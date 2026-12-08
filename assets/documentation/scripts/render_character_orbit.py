"""Render the original Idle/idle actions with a looping orthographic camera orbit.

Outputs frames to ignored tmp/; does not save or change any game source.
"""
import argparse
import hashlib
import importlib.util
import json
import math
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'tmp/content-production/character-orbit/frames'
OUT.mkdir(parents=True, exist_ok=True)
REPORT = ROOT / 'assets/documentation/animations'
REPORT.mkdir(parents=True, exist_ok=True)
spec = importlib.util.spec_from_file_location('asset_export', Path(__file__).with_name('export_blender.py'))
export = importlib.util.module_from_spec(spec)
spec.loader.exec_module(export)
parser = argparse.ArgumentParser()
parser.add_argument('--preview', action='store_true')
parser.add_argument('--size', type=int, default=384)
parser.add_argument('--samples', type=int, default=12)
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])

sources = [
    'initial_project/Client/assets/meus_assets/char/import/char.glb',
    'initial_project/Client/assets/meus_assets/char/import/char_rings.glb',
    'initial_project/Client/assets/meus_assets/char/complete_char.tscn',
    'initial_project/Client/assets/materials/blue_team_material.tres',
    'initial_project/Client/assets/materials/blue_ring_material.tres',
    'initial_project/Client/assets/meus_assets/char/expressions/normal.png',
]
export.reset()
body = export.import_glb(sources[0])
export.choose_pose(body, 'Idle')
body_rig = next(obj.parent for obj in body if obj.parent and obj.parent.type == 'ARMATURE')
body_rig.matrix_world = Matrix.Translation((0, 0, 0.5)) @ body_rig.matrix_world
body_material = export.solid_material('Time azul', export.godot_color(sources[3]))
for obj in body:
    for index, material in enumerate(obj.data.materials):
        if material.name.startswith('cor_base'):
            obj.data.materials[index] = body_material
        elif material.name.startswith('Rosto'):
            material = material.copy()
            texture = next(node for node in material.node_tree.nodes if node.type == 'TEX_IMAGE')
            texture.image = bpy.data.images.load(str(ROOT / sources[5]))
            material.node_tree.links.new(texture.outputs['Alpha'], export.principled(material).inputs['Alpha'])
            material.surface_render_method = 'DITHERED'
            obj.data.materials[index] = material

rings = export.import_glb(sources[1])
export.choose_pose(rings, 'idle')
ring_rig = next(obj.parent for obj in rings if obj.parent and obj.parent.type == 'ARMATURE')
ring_origin = ring_rig.matrix_world.copy()
ring_material = export.solid_material('Anéis azuis', export.godot_color(sources[4]))
for obj in rings:
    for index in range(len(obj.data.materials)):
        obj.data.materials[index] = ring_material
meshes = body + rings
for obj in bpy.context.scene.objects:
    if obj.type == 'MESH' and obj not in meshes:
        obj.hide_render = True  # imported armature display helpers

wrapper = (ROOT / sources[2]).read_text(encoding='utf8')
ring_offset = export.godot_matrix(wrapper.split('[node name="rings"')[1])
rest = body_rig.data.bones['hover']

def pose(frame):
    bpy.context.scene.frame_set(math.floor(frame), subframe=frame % 1)
    hover = body_rig.matrix_world @ body_rig.pose.bones['hover'].matrix @ rest.matrix_local.inverted() @ Matrix.Translation(rest.head_local)
    ring_rig.matrix_world = hover @ ring_offset @ ring_origin
    bpy.context.view_layer.update()

points = []
pose_samples = []
for frame in range(1, 49, 4):
    pose(frame)
    graph = bpy.context.evaluated_depsgraph_get()
    for obj in meshes:
        evaluated = obj.evaluated_get(graph)
        points.extend(evaluated.matrix_world @ Vector(corner) for corner in evaluated.bound_box)
    pose_samples.append({'sourceFrame': frame, 'hover': list(body_rig.pose.bones['hover'].head),
                         'head': list(body_rig.pose.bones['head'].head)})
low = Vector(tuple(min(point[i] for point in points) for i in range(3)))
high = Vector(tuple(max(point[i] for point in points) for i in range(3)))
center = (low + high) / 2
radius = max(math.hypot(point.x - center.x, point.y - center.y) for point in points)
pose(1)
export.studio(meshes, args.size, args.samples)
scene = bpy.context.scene
scene.render.resolution_y = args.size
scene.render.use_persistent_data = True
scene.world.node_tree.nodes['Background'].inputs[1].default_value = 0.4
for light in bpy.data.lights:
    light.energy *= 0.6
camera = scene.camera
camera.data.ortho_scale = max((high.z - low.z) + radius * 0.6, radius * 2) * 1.13
total = 75
indices = [0, 25, 50] if args.preview else range(total)
for index in indices:
    pose(1 + (index * 24 / 12.5) % 48)
    angle = math.radians(-70 + 360 * index / total)
    elevation = math.radians(14)
    direction = Vector((math.cos(angle) * math.cos(elevation), math.sin(angle) * math.cos(elevation), math.sin(elevation)))
    camera.location = center + direction * 8
    camera.rotation_euler = (-direction).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = str(OUT / f'{index:04d}.png')
    bpy.ops.render.render(write_still=True)
    print('ORBIT FRAME', index + 1, '/', total, flush=True)

record = {
    'previewOnly': args.preview, 'blender': bpy.app.version_string,
    'frames': total, 'frameDurationMs': 80, 'durationSeconds': 6, 'size': args.size,
    'camera': 'orthographic, 360-degree orbit, 14-degree elevation',
    'bodyAction': 'Idle', 'ringAction': 'idle', 'sourceActionFrames': [1, 49],
    'idleCyclesPerOrbit': 3, 'poseSamples': pose_samples,
    'sourcesSha256': {path: hashlib.sha256((ROOT / path).read_bytes()).hexdigest() for path in sources},
}
(REPORT / 'character-idle-orbit.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf8')

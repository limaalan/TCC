"""Render a local icon proposal from the actual character head, without editing game sources.

blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python assets/documentation/scripts/render_icon_study.py
"""
import hashlib
import importlib.util
import json
import math
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'assets/documentation/icon-study'
OUT.mkdir(parents=True, exist_ok=True)
spec = importlib.util.spec_from_file_location('asset_export', Path(__file__).with_name('export_blender.py'))
export = importlib.util.module_from_spec(spec)
spec.loader.exec_module(export)

source = 'initial_project/Client/assets/meus_assets/char/import/char.glb'
color_source = 'initial_project/Client/assets/materials/blue_team_material.tres'
expression = 'initial_project/Client/assets/meus_assets/char/expressions/normal.png'
export.reset()
body = export.import_glb(source)
export.choose_pose(body, 'Idle')
head = [obj for obj in body if 'cabeca' in obj.name.lower()]
if len(head) != 1:
    raise RuntimeError(f'Expected one head mesh, got {[obj.name for obj in head]}')

team = export.solid_material('Azul do personagem', export.godot_color(color_source))
face_image = bpy.data.images.load(str(ROOT / expression))
for obj in head:
    for index, material in enumerate(obj.data.materials):
        if material.name.startswith('cor_base'):
            obj.data.materials[index] = team
        elif material.name.startswith('Rosto'):
            material = material.copy()
            node = next(node for node in material.node_tree.nodes if node.type == 'TEX_IMAGE')
            node.image = face_image
            shader = export.principled(material)
            material.node_tree.links.new(node.outputs['Alpha'], shader.inputs['Alpha'])
            material.surface_render_method = 'DITHERED'
            obj.data.materials[index] = material

meshes = export.freeze_meshes(head)
export.clean_scene(set(meshes))
export.normalize(meshes)
export.studio(meshes, 1024, 64)
scene = bpy.context.scene
scene.render.resolution_y = 1024
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.78, 0.85, 1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = 0.35
for light in bpy.data.lights:
    light.energy *= 0.5
# Reframe the orthographic camera for a square icon rather than the 4:3 plates.
bpy.data.objects.remove(scene.camera, do_unlink=True)
variants = [('head-three-quarter', -70, 20), ('head-isometric', -45, math.degrees(math.atan(1 / math.sqrt(2))))]
for identity, azimuth, elevation in variants:
    if scene.camera:
        bpy.data.objects.remove(scene.camera, do_unlink=True)
    camera = export.camera_for(meshes, elevation=elevation, azimuth=azimuth)
    camera.data.ortho_scale *= 0.92
    scene.render.filepath = str(OUT / (identity + '.png'))
    bpy.ops.render.render(write_still=True)

record = {
    'status': 'Render de origem do ícone aprovado para o site; aplicação ao executável em etapa própria',
    'blender': bpy.app.version_string,
    'projection': 'orthographic',
    'size': [1024, 1024],
    'expression': 'normal, existente no jogo',
    'variants': [{'file': name + '.png', 'azimuth': yaw, 'elevation': pitch} for name, yaw, pitch in variants],
    'sourcesSha256': {path: hashlib.sha256((ROOT / path).read_bytes()).hexdigest() for path in [source, color_source, expression]},
}
(OUT / 'metadata.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
print('ICON STUDY READY', flush=True)

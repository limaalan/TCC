"""Produce static, self-contained web GLBs and report renders from actual assets.

blender --background --factory-startup --disable-autoexec --python export_blender.py
Optional arguments after --: --only character-blue --size 1920 --samples 32
Never saves or alters a source .blend/.glb/.tscn.
"""
import argparse
import hashlib
import json
import math
import re
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Vector

REPO = Path(__file__).resolve().parents[3]
MATERIALS = REPO / 'assets/documentation'
WEB = REPO / 'website/static'
CATALOG = json.loads((MATERIALS / 'catalog.json').read_text(encoding='utf8'))


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def import_glb(path):
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(REPO / path))
    imported = [o for o in bpy.context.scene.objects if o not in before]
    # The glTF importer creates an Icosphere as an armature display helper.
    # It is not part of the rendered character and must not reach the web asset.
    return [o for o in imported if o.type == 'MESH' and len(o.data.materials) > 0]


def principled(material):
    material.use_nodes = True
    return next(n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')


def godot_color(path):
    text = (REPO / path).read_text(encoding='utf8')
    match = re.search(r'albedo_color = Color\(([^)]+)\)', text)
    return tuple(float(x) for x in match[1].split(','))


def solid_material(name, color, emission=None):
    material = bpy.data.materials.new(name)
    bsdf = principled(material)
    material.diffuse_color = color
    bsdf.inputs['Base Color'].default_value = color
    bsdf.inputs['Roughness'].default_value = 0.65
    if emission:
        bsdf.inputs['Emission Color'].default_value = (*emission, 1)
        bsdf.inputs['Emission Strength'].default_value = 0.3
    return material


def apply_face_override(meshes, variant):
    texture = 'happy_face_yellow.png'
    if variant == 'black-alpha':
        texture = 'happy_face_black_alpha.png'
    source = REPO / 'initial_project/Client/assets/meus_assets/shared/textures' / texture
    image = bpy.data.images.load(str(source), check_existing=True)
    for obj in meshes:
        for index, old in enumerate(obj.data.materials):
            if old and ('face_texture' in old.name or old.name == 'face' or old.name == 'rosto'):
                material = bpy.data.materials.new('Face web ' + obj.name)
                bsdf = principled(material)
                node = material.node_tree.nodes.new('ShaderNodeTexImage')
                node.image = image
                node.interpolation = 'Closest'
                material.node_tree.links.new(node.outputs['Color'], bsdf.inputs['Base Color'])
                if variant == 'black-alpha':
                    material.node_tree.links.new(node.outputs['Alpha'], bsdf.inputs['Alpha'])
                    material.surface_render_method = 'DITHERED'
                material.use_backface_culling = False
                obj.data.materials[index] = material


def choose_pose(objects, action_name):
    armatures = {o.parent for o in objects if o.parent and o.parent.type == 'ARMATURE'}
    for armature in armatures:
        actions = [a for a in bpy.data.actions if a.name == action_name]
        if actions:
            armature.animation_data_create()
            armature.animation_data.action = actions[0]
            if actions[0].slots:
                armature.animation_data.action_slot = actions[0].slots[0]
            for track in armature.animation_data.nla_tracks:
                track.mute = True
    bpy.context.scene.frame_set(1)
    bpy.context.view_layer.update()


def freeze_meshes(objects, transform=None):
    result = []
    graph = bpy.context.evaluated_depsgraph_get()
    for obj in objects:
        evaluated = obj.evaluated_get(graph)
        mesh = bpy.data.meshes.new_from_object(evaluated, depsgraph=graph)
        frozen = bpy.data.objects.new(obj.name + ' web', mesh)
        bpy.context.collection.objects.link(frozen)
        frozen.matrix_world = obj.matrix_world.copy()
        if transform is not None:
            frozen.matrix_world = transform @ frozen.matrix_world
        result.append(frozen)
    return result


def build_character(entry):
    body = import_glb(entry['sources'][0])
    choose_pose(body, 'Idle')
    team = solid_material('Time ' + entry['team'], godot_color(entry['sources'][2]))
    for obj in body:
        for index, mat in enumerate(obj.data.materials):
            if mat and mat.name.startswith('cor_base'):
                obj.data.materials[index] = team
    frozen = freeze_meshes(body, Matrix.Translation((0, 0, 0.5)))
    # Ring mesh coordinates already surround their hover origin. Use the hover
    # bone's current world location, matching CompleteChar's bone attachment.
    armature = next(o.parent for o in body if o.parent and o.parent.type == 'ARMATURE')
    # Blender reorients imported bone axes for editing. Remove that rest-axis
    # rotation before attaching a glTF scene, as Godot attaches to node axes.
    rest = armature.data.bones['hover']
    hover = armature.matrix_world @ armature.pose.bones['hover'].matrix @ rest.matrix_local.inverted() @ Matrix.Translation(rest.head_local)
    wrapper = (REPO / 'initial_project/Client/assets/meus_assets/char/complete_char.tscn').read_text(encoding='utf8')
    ring_block = wrapper.split('[node name="rings"')[1]
    offset = Matrix.Translation((0, 0, 0.5)) @ hover @ godot_matrix(ring_block)
    rings = import_glb(entry['sources'][1])
    choose_pose(rings, 'idle')
    ring_color = godot_color(entry['sources'][3])
    ring_material = solid_material('Anéis ' + entry['team'], ring_color)
    for obj in rings:
        for index in range(len(obj.data.materials)):
            obj.data.materials[index] = ring_material
    frozen.extend(freeze_meshes(rings, offset))
    return frozen


def godot_matrix(text):
    match = re.search(r'^transform = Transform3D\(([^)]+)\)', text, re.M)
    if not match:
        return Matrix.Identity(4)
    a = [float(x) for x in match[1].split(',')]
    matrix = Matrix(((a[0], a[3], a[6], a[9]),
                     (a[1], a[4], a[7], a[10]),
                     (a[2], a[5], a[8], a[11]), (0, 0, 0, 1)))
    # Godot uses Y up and glTF import converts to Blender's Z up.
    conversion = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
    return conversion @ matrix @ conversion.inverted()


def build_map(entry):
    scene = (REPO / entry['sources'][0]).read_text(encoding='utf8')
    blocks = re.findall(r'(^\[node [^\n]+\]\n)(.*?)(?=^\[|\Z)', scene, re.M | re.S)
    transforms = {'': Matrix.Identity(4)}
    frozen = []
    floors = {'BaseFloor': entry['sources'][1], 'FirstFloor': entry['sources'][2], 'SecondFloor': entry['sources'][3]}
    # Current runtime GLBs have neutral lower floors. For the documentation,
    # restore the author's colored floor materials from the Blender source.
    palette = entry['floorMaterials']
    material_names = list(palette.values()) + [entry['pillarMaterial']]
    with bpy.data.libraries.load(str(REPO / entry['materialLibrary']), link=False) as (_, library):
        library.materials = material_names.copy()
    materials = dict(zip(material_names, library.materials))
    pillar_material = materials[entry['pillarMaterial']]
    for header, body in blocks:
        name = re.search(r'name="([^"]+)"', header)[1]
        parent = re.search(r'parent="([^"]+)"', header)
        if not parent:
            continue
        parent_path = '' if parent[1] == '.' else parent[1]
        full = parent_path + '/' + name if parent_path else name
        transform = transforms.get(parent_path, Matrix.Identity(4)) @ godot_matrix(body)
        transforms[full] = transform
        if name in floors and 'instance=' in header:
            meshes = import_glb(floors[name])
            for mesh in meshes:
                for index in range(len(mesh.data.materials)):
                    mesh.data.materials[index] = materials[palette[name]]
            frozen.extend(freeze_meshes(meshes, transform))
        if 'instance=ExtResource("3_he8tb")' in header:
            # Same BoxMesh dimensions/offset as pilar.tscn, not replacement art.
            bpy.ops.mesh.primitive_cube_add(size=1)
            pillar = bpy.context.object
            pillar.name = full
            pillar.data.materials.append(pillar_material)
            pillar.matrix_world = transform @ Matrix.Translation((0, 0, 1.4833479)) @ Matrix.Diagonal((0.5, 0.5, 3.0, 1))
            frozen.append(pillar)
    return frozen


def bounds(objects):
    points = [o.matrix_world @ Vector(corner) for o in objects for corner in o.bound_box]
    low = Vector(tuple(min(p[i] for p in points) for i in range(3)))
    high = Vector(tuple(max(p[i] for p in points) for i in range(3)))
    return low, high


def normalize(objects):
    low, high = bounds(objects)
    center = (low + high) / 2
    scale = 2 / max(high - low)
    transform = Matrix.Scale(scale, 4) @ Matrix.Translation(-center)
    for obj in objects:
        obj.matrix_world = transform @ obj.matrix_world
    bpy.context.view_layer.update()


def clean_scene(keep):
    for obj in list(bpy.data.objects):
        if obj not in keep:
            bpy.data.objects.remove(obj, do_unlink=True)
    for data in (bpy.data.actions, bpy.data.armatures):
        for item in list(data):
            if item.users == 0:
                data.remove(item)


def camera_for(objects, elevation=18, azimuth=-55):
    low, high = bounds(objects)
    center = (low + high) / 2
    theta, phi = math.radians(azimuth), math.radians(elevation)
    direction = Vector((math.cos(theta) * math.cos(phi), math.sin(theta) * math.cos(phi), math.sin(phi)))
    camera_data = bpy.data.cameras.new('Câmera da documentação')
    camera = bpy.data.objects.new('Câmera da documentação', camera_data)
    bpy.context.collection.objects.link(camera)
    camera.location = center + direction * 8
    camera.rotation_euler = (-direction).to_track_quat('-Z', 'Y').to_euler()
    camera_data.type = 'ORTHO'
    bpy.context.scene.camera = camera
    bpy.context.view_layer.update()
    inverse = camera.matrix_world.inverted()
    points = [inverse @ (o.matrix_world @ Vector(c)) for o in objects for c in o.bound_box]
    width = max(p.x for p in points) - min(p.x for p in points)
    height = max(p.y for p in points) - min(p.y for p in points)
    aspect = bpy.context.scene.render.resolution_x / bpy.context.scene.render.resolution_y
    camera_data.ortho_scale = max(width, height * aspect) * 1.22
    return camera


def studio(objects, size, samples, map_asset=False):
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = size
    scene.render.resolution_y = round(size * 0.75)
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGBA'
    scene.render.film_transparent = True
    scene.world = bpy.data.worlds.new('Estúdio neutro')
    scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value = (0.65, 0.7, 0.8, 1)
    scene.world.node_tree.nodes['Background'].inputs[1].default_value = 0.65
    scene.view_settings.view_transform = 'Standard'
    scene.view_settings.look = 'None'
    for name, position, energy, area in [
        ('Principal', (3, -4, 5), 280, 4), ('Preenchimento', (-4, -2, 2), 120, 4), ('Recorte', (1, 3, 4), 220, 3)]:
        data = bpy.data.lights.new(name, 'AREA')
        data.energy, data.shape, data.size = energy, 'DISK', area
        light = bpy.data.objects.new(name, data)
        bpy.context.collection.objects.link(light)
        light.location = position
        light.rotation_euler = (-light.location).to_track_quat('-Z', 'Y').to_euler()
    camera_for(objects, elevation=30 if map_asset else 14, azimuth=-55)


def produce(entry, size, samples):
    reset()
    if entry.get('kind') == 'character':
        meshes = build_character(entry)
    elif entry.get('kind') == 'map':
        meshes = build_map(entry)
    else:
        imported = import_glb(entry['sources'][0])
        if entry.get('faceOverride'):
            apply_face_override(imported, entry['faceOverride'])
        for name, source in entry.get('materialOverrides', {}).items():
            color = godot_color(source)
            matches = {material for obj in imported for material in obj.data.materials
                       if material and material.name == name}
            if not matches:
                raise ValueError(f'Material override target not found: {name}')
            for material in matches:
                material.diffuse_color = color
                principled(material).inputs['Base Color'].default_value = color
        rotate_x = Matrix.Rotation(math.radians(entry.get('rotateX', 0)), 4, 'X')
        rotate_z = Matrix.Rotation(math.radians(entry.get('rotateZ', 0)), 4, 'Z')
        meshes = freeze_meshes(imported, rotate_z @ rotate_x)
    clean_scene(set(meshes))
    normalize(meshes)
    for image in bpy.data.images:
        if image.size[0] > 1024 or image.size[1] > 1024:
            factor = 1024 / max(image.size)
            image.scale(round(image.size[0] * factor), round(image.size[1] * factor))
        if image.size[0] and not image.packed_file:
            image.pack()
    bpy.ops.object.select_all(action='DESELECT')
    for obj in meshes:
        obj.select_set(True)
    destination = WEB / 'models' / (entry['id'] + '.glb')
    destination.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(destination), export_format='GLB', use_selection=True,
        export_animations=False, export_cameras=False, export_lights=False, export_extras=False,
        export_materials='EXPORT', export_yup=True, export_image_format='AUTO')
    studio(meshes, size, samples, entry.get('kind') == 'map')
    output = MATERIALS / 'renders' / (entry['id'] + '.png')
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.scene.render.filepath = str(output)
    bpy.ops.render.render(write_still=True)
    record = {**entry, 'blender': bpy.app.version_string, 'glbBytes': destination.stat().st_size,
        'glbSha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
        'vertices': sum(len(o.data.vertices) for o in meshes),
        'triangles': sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in meshes),
        'renderSize': [size, round(size * 0.75)], 'normalizedMaxDimension': 2,
        'sourcesSha256': {p: hashlib.sha256((REPO / p).read_bytes()).hexdigest() for p in entry['sources']}}
    record_path = MATERIALS / 'metadata' / (entry['id'] + '.json')
    record_path.parent.mkdir(parents=True, exist_ok=True)
    record_path.write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
    print('PRODUCED', entry['id'], destination.stat().st_size, flush=True)


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    parser = argparse.ArgumentParser()
    parser.add_argument('--only', nargs='*')
    parser.add_argument('--size', type=int, default=1920)
    parser.add_argument('--samples', type=int, default=32)
    options = parser.parse_args(args)
    for item in CATALOG['models']:
        if options.only and item['id'] not in options.only:
            continue
        produce(item, options.size, options.samples)

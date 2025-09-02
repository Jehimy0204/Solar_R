import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  private usuarios: Array<CreateUsuarioDto & { id: string }> = [];

  create(createUsuarioDto: CreateUsuarioDto) {
    const nuevoUsuario = { id: Date.now().toString(), ...createUsuarioDto };
    this.usuarios.push(nuevoUsuario);
    return nuevoUsuario;
  }

  findAll() {
    return this.usuarios;
  }

  findOne(id: string) {
    return this.usuarios.find(usuario => usuario.id === id);
  }

  update(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    const index = this.usuarios.findIndex(usuario => usuario.id === id);
    if (index !== -1) {
      this.usuarios[index] = { ...this.usuarios[index], ...updateUsuarioDto };
      return this.usuarios[index];
    }
    return null;
  }

  remove(id: string) {
    const index = this.usuarios.findIndex(usuario => usuario.id === id);
    if (index !== -1) {
      const deletedUsuario = this.usuarios.splice(index, 1);
      return deletedUsuario[0];
    }
    return null;
  }
}

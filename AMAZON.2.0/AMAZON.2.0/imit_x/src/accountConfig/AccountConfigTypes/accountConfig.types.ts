// accountConfig.types.ts
// Tipos para usuario/cuenta

export interface UserData {
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  notificaciones: boolean;
  tema: string;
}

export interface PasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

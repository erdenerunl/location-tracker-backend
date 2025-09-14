// src/models/User.ts
import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

// User belgesinin TypeScript arayüzü (interface)
export interface IUser extends Document {
  email: string;
  password_hash: string; // Veritabanında şifreyi açık metin olarak asla tutmayacağız!
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true, // Her email adresi benzersiz olmalı
    lowercase: true,
  },
  password_hash: {
    type: String,
    required: true,
  },
}, {
  timestamps: true, // createdAt ve updatedAt alanlarını otomatik ekler
});

// Şifre hash'leme işlemi
// Kullanıcı kaydedilmeden (pre-save) hemen önce bu fonksiyon çalışacak
UserSchema.pre<IUser>('save', async function(next) {
  if (!this.isModified('password_hash')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password_hash = await bcrypt.hash(this.password_hash, salt);
  next();
});

// Gelen şifre ile veritabanındaki hash'i karşılaştıran metod
UserSchema.methods.comparePassword = function(password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password_hash);
};

export default mongoose.model<IUser>('User', UserSchema);
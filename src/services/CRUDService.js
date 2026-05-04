import bcrypt from 'bcryptjs';
import db from '../models/index.js';

const createNewUser = async (data) => {
  const hashedPassword = bcrypt.hashSync(data.password || '', 10);

  await db.user.create({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    password: hashedPassword,
    address: data.address || null,
    phoneNumber: data.phoneNumber || null,
    gender: data.gender === '1',
    roleId: data.roleId || '0'
  });
};

const getAllUser = async () => {
  return db.user.findAll({ raw: true });
};

const getUserInfoById = async (userId) => {
  return db.user.findOne({
    where: {
      id: userId
    },
    raw: true
  });
};

const updateUser = async (data) => {
  const payload = {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    address: data.address || null,
    phoneNumber: data.phoneNumber || null,
    gender: data.gender === '1',
    roleId: data.roleId || '0'
  };

  if (data.password && data.password.trim()) {
    payload.password = bcrypt.hashSync(data.password, 10);
  }

  await db.user.update(payload, {
    where: {
      id: data.id
    }
  });
};

const deleteUserById = async (userId) => {
  await db.user.destroy({
    where: {
      id: userId
    }
  });
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById
};

import PermissionType from './PermissionType';

const DataBase = [
  {
    email: 'master@hcode.com.br',
    password: '123456',
    permission: PermissionType.ADMIN,
  },
  {
    email: 'user@hcode.com.br',
    password: 'u53rp@ss',
    permission: PermissionType.USER,
  },
  {
    email: 'a@b',
    password: '123456',
    permission: PermissionType.USER,
  },
];

export default DataBase;

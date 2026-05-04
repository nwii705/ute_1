import CRUDService from '../services/CRUDService.js';

const getHomePage = async (req, res) => {
  return res.redirect('/get-crud');
};

const getCRUD = async (req, res) => {
  const data = await CRUDService.getAllUser();
  return res.render('crud.ejs', {
    data,
    message: req.query.message || ''
  });
};

const postCRUD = async (req, res) => {
  await CRUDService.createNewUser(req.body);
  return res.redirect('/get-crud');
};

const getEditCRUD = async (req, res) => {
  const userId = req.query.id;
  const userData = await CRUDService.getUserInfoById(userId);

  return res.render('edit.ejs', {
    userData
  });
};

const putCRUD = async (req, res) => {
  await CRUDService.updateUser(req.body);
  return res.redirect('/get-crud');
};

const deleteCRUD = async (req, res) => {
  await CRUDService.deleteUserById(req.body.id);
  return res.redirect('/get-crud');
};

export default {
  getHomePage,
  getCRUD,
  postCRUD,
  getEditCRUD,
  putCRUD,
  deleteCRUD
};

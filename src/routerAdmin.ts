import express from "express";
import restaurantController from "./controllers/restaurent.controller";
const routerAdmin = express.Router();

routerAdmin.get("/", restaurantController.goHome);

routerAdmin.get("/login", restaurantController.getLogin);

routerAdmin.get("/signup", restaurantController.getSignup);

export default routerAdmin;

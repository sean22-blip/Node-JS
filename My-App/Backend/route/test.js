import { Router } from "express";
import { Name, Age} from "../controller/testController.js";
const testRouter = Router();


testRouter.get('/name', Name );
testRouter.get('/age', Age );

export default testRouter;
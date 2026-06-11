import {v4 as uuidv4} from 'uuid';
import {asyncLocalStore} from "../utilities/asyncLocalStorage.js";

export function attachCoReationId(req, res, next) {
  const coRelationId=uuidv4();
  console.log(coRelationId);
  req.headers["co-realtion-id"]=coRelationId;
  asyncLocalStore.run({coRelationId:coRelationId},()=>{
    next()
  })
}
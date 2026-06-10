import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {connectDB} from "./config/db.config.js"
import {serverConfig } from "./config/index.js";
import mongoose from 'mongoose';
import {app} from "./app.js";

connectDB()

  .then(() => {
    app.listen(serverConfig.port, () => {
      console.log(`Server is running on port ${serverConfig.port}`)
    })
  }).catch((err) => {
    console.error(err)
  })
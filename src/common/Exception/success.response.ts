import express from 'express';
import { ISuccess } from '../interface/success.interface';

export const SuccessResponse = ({ res, message = "Ok", status = 200, data }: ISuccess) => {
    res.status(status).json({
        message: message,
        data
    })
}
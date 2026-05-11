import { Router } from "express";
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import prisma from "../db";

const router = Router();

const registerSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

router.post("/register", async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = registerSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({ where: { username } });
    if (existingUser) {
      res.status(400).json({ message: "El usuario ya existe" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { username, password: hashedPassword },
    });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "fallback_secret", {
      expiresIn: "1d",
    });

    res.status(201).json({ user: { id: user.id, username: user.username }, token });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ errors: error.issues });
    } else {
      res.status(500).json({ message: "Error en el servidor" });
    }
  }
});

router.post("/login", async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      res.status(400).json({ message: "Credenciales inválidas" });
      return;
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      res.status(400).json({ message: "Credenciales inválidas" });
      return;
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "fallback_secret", {
      expiresIn: "1d",
    });

    res.status(200).json({ user: { id: user.id, username: user.username }, token });
  } catch (error) {
    res.status(500).json({ message: "Error en el servidor" });
  }
});

export default router;
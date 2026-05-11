import { Router } from "express";
import type { Response } from "express";
import { z } from "zod";
import prisma from "../db";
import { authenticate } from "../middlewares/auth.middleware";
import type { AuthRequest } from "../middlewares/auth.middleware";

const router = Router();

const petSchema = z.object({
  name: z.string().min(1, "Name is required"),
  breed: z.string().min(1, "Breed is required"),
  gender: z.string().min(1, "Gender is required"),
  age: z.number().min(0, "Age must be positive"),
  ownerName: z.string().min(1, "Owner name is required"),
});

// Create Pet
router.post("/", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) { res.status(401).json({ message: "No autorizado" }); return; }

    const data = petSchema.parse(req.body);

    const pet = await prisma.pet.create({
      data: {
        ...data,
        userId,
      },
    });

    res.status(201).json(pet);
  } catch (error) {
    if (error instanceof z.ZodError) res.status(400).json({ errors: error.issues });
    else res.status(500).json({ message: "Error del servidor" });
  }
});

// Get all Pets for authenticated user
router.get("/", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) { res.status(401).json({ message: "No autorizado" }); return; }

    const pets = await prisma.pet.findMany({
      where: { userId },
      include: { vaccines: true },
    });

    res.status(200).json(pets);
  } catch (error) {
    res.status(500).json({ message: "Error del servidor" });
  }
});

// Delete Pet
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) { res.status(401).json({ message: "No autorizado" }); return; }

    const id = req.params.id as string;

    const pet = await prisma.pet.findUnique({ where: { id } });
    if (!pet || pet.userId !== userId) {
      res.status(404).json({ message: "Mascota no encontrada o sin permiso" });
      return;
    }

    await prisma.pet.delete({ where: { id } });
    res.status(200).json({ message: "Mascota eliminada exitosamente" });
  } catch (error) {
    res.status(500).json({ message: "Error del servidor" });
  }
});

export default router;
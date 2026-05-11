import { Router } from "express";
import type { Response } from "express";
import { z } from "zod";
import prisma from "../db";
import { authenticate } from "../middlewares/auth.middleware";
import type { AuthRequest } from "../middlewares/auth.middleware";

const router = Router();

const vaccineSchema = z.object({
  name: z.string().min(1, "Name is required"),
  date: z.string().transform((str) => new Date(str)),
  petId: z.string().min(1, "Pet ID is required"),
});

// Add Vaccine
router.post("/", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) { res.status(401).json({ message: "No autorizado" }); return; }

    const { name, date, petId } = vaccineSchema.parse(req.body);

    const pet = await prisma.pet.findUnique({ where: { id: petId } });
    if (!pet || pet.userId !== userId) {
      res.status(404).json({ message: "Mascota no encontrada o sin permiso" });
      return;
    }

    const vaccine = await prisma.vaccine.create({
      data: {
        name,
        date,
        petId,
      },
    });

    res.status(201).json(vaccine);
  } catch (error) {
    if (error instanceof z.ZodError) res.status(400).json({ errors: error.issues });
    else res.status(500).json({ message: "Error del servidor" });
  }
});

// Delete Vaccine
router.delete("/:id", authenticate, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) { res.status(401).json({ message: "No autorizado" }); return; }

    const id = req.params.id as string;

    const vaccine = await prisma.vaccine.findUnique({ where: { id }, include: { pet: true } });
    if (!vaccine || vaccine.pet.userId !== userId) {
      res.status(404).json({ message: "Vacuna no encontrada o sin permiso" });
      return;
    }

    await prisma.vaccine.delete({ where: { id } });
    res.status(200).json({ message: "Vacuna eliminada exitosamente" });
  } catch (error) {
    res.status(500).json({ message: "Error del servidor" });
  }
});

export default router;
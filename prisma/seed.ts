import { prisma } from "../src/libs/prisma";
import type { Prisma } from "./generated/prisma/client";

async function seedRole() {
	const countRole = await prisma.role.count();

	if (countRole > 0) {
		console.log("Roles ya existentes, saltando seed.");
		return;
	}

	const sample: Prisma.RoleCreateInput[] = [
		{ name: "Usuario" },
		{ name: "Supervisor" },
		{ name: "Director" },
		{ name: "Administrador" },
	];

	await prisma.role.createMany({ data: sample });

	console.log("Seed completado: roles insertados.");
}

async function seedState() {
	const countState = await prisma.state.count();

	if (countState > 0) {
		console.log("Estados ya existentes, saltando seed.");
		return;
	}

	const sample: Prisma.StateCreateInput[] = [
		{ name: "Activo" },
		{ name: "Inactivo" },
		{ name: "Eliminado" },
	];

	await prisma.state.createMany({ data: sample });

	console.log("Seed completado: estados insertados.");
}

async function seedStateDocument() {
	const countStateDocument = await prisma.stateDocument.count();

	if (countStateDocument > 0) {
		console.log("Estados de documentos ya existentes, saltando seed.");
		return;
	}

	const sample: Prisma.StateDocumentCreateInput[] = [
		{ name: "Pendiente" },
		{ name: "En revisión" },
		{ name: "Aprobado" },
		{ name: "Rechazado" },
		{ name: "Vencido" },
	];

	await prisma.stateDocument.createMany({ data: sample });

	console.log("Seed completado: estados de documentos insertados.");
}

async function seedPeriodicity() {
  const countPeriodicity = await prisma.periodicity.count();

  if (countPeriodicity > 0) {
    console.log("Periodicidades ya existentes, saltando seed.");
    return;
  }

  const sample: Prisma.PeriodicityCreateInput[] = [
    { name: "Diaria" },
    { name: "Semanal" },
    { name: "Quincenal" },
    { name: "Mensual" },
    { name: "Trimestral"},
    { name: "Semestral"},
    { name: "Anual" },
  ];

  await prisma.periodicity.createMany({ data: sample });

  console.log("Seed completado: periodicidades insertadas.");
}


export const main = async () => {
	await seedRole();
	await seedState();
	await seedStateDocument();
	await seedPeriodicity();
};

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

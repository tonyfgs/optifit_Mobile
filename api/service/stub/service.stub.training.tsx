import { ESearchTrainingFilter } from "@/enum/enum.search-filter.training";
import {
  ExerciceDTO,
  SessionDTO,
  TrainingDTO,
  UpdateTrainingDTO,
} from "../dto/dto.training";
import { ITrainingService } from "../interface/service.interface.training";

export class TrainingServiceStub implements ITrainingService {
  private readonly trainings: TrainingDTO[] = [
    {
      Id: "t1",
      Name: "Full Body Starter",
      Description: "Programme d'initiation complet pour débutants.",
      Sessions: [
        {
          Id: "s1",
          Name: "Jour 1 - Haut du corps",
          Description: "Focus sur les bras, épaules et poitrine.",
          Category: "WARM_UP",
          Exercices: [
            {
              Id: "e1",
              Name: "Pompes",
              Description: "Renforce les pectoraux et les triceps.",
              Target: "CHEST",
              Image: "pompes.jpg",
              Video: "pompes.mp4",
              Duration: 10,
              NbSet: 3,
              RestTime: 60,
              NbRep: 12,
              Passed: false,
            },
            {
              Id: "e2",
              Name: "Curl haltère",
              Description: "Travail des biceps.",
              Target: "ARM",
              Image: "curl.jpg",
              Video: "curl.mp4",
              Duration: 15,
              NbSet: 3,
              RestTime: 45,
              NbRep: 10,
              Weight: 8,
              Passed: false,
            },
          ],
        },
        {
          Id: "s2",
          Name: "Jour 2 - Bas du corps",
          Description: "Travail des jambes et fessiers.",
          Category: "TRAINING",
          Exercices: [
            {
              Id: "e3",
              Name: "Squats",
              Description: "Renforce les jambes et fessiers.",
              Target: "LEG",
              Image: "squat.jpg",
              Video: "squat.mp4",
              Duration: 0,
              NbSet: 4,
              RestTime: 60,
              NbRep: 15,
              Passed: false,
            },
            {
              Id: "e4",
              Name: "Fentes",
              Description: "Développe les quadriceps et ischio-jambiers.",
              Target: "LEG",
              Image: "fente.jpg",
              Video: "fente.mp4",
              Duration: 0,
              NbSet: 3,
              RestTime: 45,
              NbRep: 12,
              Passed: false,
            },
          ],
        },
      ],
    },
    {
      Id: "t2",
      Name: "Cardio Express",
      Description: "Séances courtes et intenses pour brûler des calories.",
      Sessions: [
        {
          Id: "s3",
          Name: "HIIT 20 min",
          Description: "Enchaînement rapide d'exercices.",
          Category: "WARM_UP",
          Exercices: [
            {
              Id: "e5",
              Name: "Burpees",
              Description: "Exercice complet pour le cardio.",
              Target: "CARDIO",
              Image: "burpee.jpg",
              Video: "burpee.mp4",
              Duration: 30,
              NbSet: 4,
              RestTime: 30,
              NbRep: 0,
              Passed: false,
            },
            {
              Id: "e6",
              Name: "Jumping Jacks",
              Description: "Échauffement et endurance.",
              Target: "CARDIO",
              Image: "jumpingjack.jpg",
              Video: "jumpingjack.mp4",
              Duration: 60,
              NbSet: 3,
              RestTime: 20,
              NbRep: 0,
              Passed: false,
            },
          ],
        },
      ],
    },
    {
      Id: "t3",
      Name: "Renforcement Core",
      Description: "Travail spécifique du gainage et des abdos.",
      Sessions: [
        {
          Id: "s4",
          Name: "Abdos explosifs",
          Description: "Séance abdos intense.",
          Category: "TRAINING",
          Exercices: [
            {
              Id: "e7",
              Name: "Crunchs",
              Description: "Renforcement du grand droit abdominal.",
              Target: "CHEST",
              Image: "crunch.jpg",
              Video: "crunch.mp4",
              Duration: 0,
              NbSet: 4,
              RestTime: 30,
              NbRep: 20,
              Passed: false,
            },
            {
              Id: "e8",
              Name: "Planche",
              Description: "Gainage isométrique.",
              Target: "CHEST",
              Image: "plank.jpg",
              Video: "plank.mp4",
              Duration: 60,
              NbSet: 3,
              RestTime: 30,
              NbRep: 0,
              Passed: false,
            },
          ],
        },
      ],
    },
    {
      Id: "t4",
      Name: "Force & Masse",
      Description: "Programme orienté prise de muscle.",
      Sessions: [
        {
          Id: "s5",
          Name: "Pecs & Triceps",
          Description: "Travail des muscles du haut du torse.",
          Category: "TRAINING",
          Exercices: [
            {
              Id: "e9",
              Name: "Développé couché",
              Description: "Exercice principal pour les pectoraux.",
              Target: "CHEST",
              Image: "benchpress.jpg",
              Video: "benchpress.mp4",
              Duration: 0,
              NbSet: 4,
              RestTime: 90,
              NbRep: 8,
              Weight: 40,
              Passed: false,
            },
            {
              Id: "e10",
              Name: "Dips",
              Description: "Renforcement des triceps.",
              Target: "ARM",
              Image: "dips.jpg",
              Video: "dips.mp4",
              Duration: 0,
              NbSet: 3,
              RestTime: 60,
              NbRep: 10,
              Passed: false,
            },
          ],
        },
      ],
    },
    {
      Id: "t5",
      Name: "Mobilité & Étirements",
      Description: "Programme doux pour améliorer la souplesse.",
      Sessions: [
        {
          Id: "s6",
          Name: "Étirements du matin",
          Description: "Routine pour bien démarrer la journée.",
          Category: "STRETCHING",
          Exercices: [
            {
              Id: "e11",
              Name: "Étirement dos",
              Description: "Soulage le bas du dos.",
              Target: "BACK",
              Image: "stretch_back.jpg",
              Video: "stretch_back.mp4",
              Duration: 45,
              NbSet: 2,
              RestTime: 30,
              NbRep: 0,
              Passed: false,
            },
            {
              Id: "e12",
              Name: "Étirement ischio-jambiers",
              Description: "Améliore la flexibilité des jambes.",
              Target: "LEG",
              Image: "stretch_hamstrings.jpg",
              Video: "stretch_hamstrings.mp4",
              Duration: 60,
              NbSet: 2,
              RestTime: 30,
              NbRep: 0,
              Passed: false,
            },
          ],
        },
      ],
    },
  ];

  getAllTrainings(): Promise<TrainingDTO[]> {
    return Promise.resolve(this.trainings);
  }
  getTrainings(spec: ESearchTrainingFilter): Promise<TrainingDTO[]> {
    return Promise.resolve(this.trainings);
  }
  getTraining(id: string): Promise<TrainingDTO | undefined> {
    return Promise.resolve(this.trainings.find((x) => x.Id === id));
  }
  getSession(id: string): Promise<SessionDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  getExercice(id: string): Promise<ExerciceDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  createTraining(training: TrainingDTO): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  editTraining(
    training: UpdateTrainingDTO
  ): Promise<UpdateTrainingDTO> | undefined {
    throw new Error("Method not implemented.");
  }
  duplicateTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
  deleteTraining(id: string): Promise<TrainingDTO | undefined> {
    throw new Error("Method not implemented.");
  }
}

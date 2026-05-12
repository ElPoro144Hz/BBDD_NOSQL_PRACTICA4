var {Seeder} = require ('mongoose-data-seed');
var Patient = require ( '../models/patient');

const data = [
    {
        name: 'David',
        surname: 'Castellanos Yuste',
        dni: 'G02-001',
        city: "Madrid",
        profession: ["Estudiante de Ingeniería Biomédica"],
        medicalHistory: []
    },
    {
        name: 'Sergio',
        surname: 'Carretero García',
        dni: 'G02-002',
        city: "Madrid",
        profession: ["Estudiante de Ingeniería Biomédica"],
        medicalHistory: []
    },
    {
        name: 'Tae Hyun',
        surname: 'Paek Lee',
        dni: 'G02-003',
        city: "Madrid",
        profession: ["Estudiante de Ingeniería Biomédica"],
        medicalHistory: []
    }
];

class PatientsSeeder extends Seeder {
    async shouldRun() {
        const count = await Patient.countDocuments().exec();

        return count === 0;
    }

    async run() {
        return Patient.create(data);
    }
}
module.exports = PatientsSeeder;
var {Seeder} = require ('mongoose-data-seed');
var Patient = require ( '../models/patient');

const data = [
    {
        name: 'David',
        surname: 'Castellanos Yuste',
        dni: '12345678A',
        city: "Madrid",
        profession: ["Estudiante de Ingeniería Biomédica"],
        medicalHistory: []
    },
    {
        name: 'Sergio',
        surname: 'Carretero García',
        dni: '98765432B',
        city: "Madrid",
        profession: ["Estudiante de Ingeniería Biomédica"],
        medicalHistory: []
    },
    {
        name: 'Tae Hyun',
        surname: 'Paek Lee',
        dni: '12349876C',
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
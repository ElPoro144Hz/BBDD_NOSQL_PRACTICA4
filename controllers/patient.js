// Cargamos los modelos para usarlos posteriormente
const Patient = require('../models/patient');

exports.list = async function() {
    console.log("entra en el método list")
    let patients = await Patient.find();
    console.log("patients: ", patients);
    return patients;
}

exports.read = async function(patientId) {
    let readPatient = await Patient.findOne({_id: patientId});
    return readPatient;
}

exports.create = async function(body) {
    let createPatient = await Patient.create(body);
    console.log("Nuevo paciente: ", createPatient);
    return createPatient;
}

exports.update= async function(patientId, body) {
    let updatePatient = await Patient.findOneAndUpdate({_id:patientId}, body, {new: true});
    console.log("Actualizamos al paciente: ", updatePatient);
    console.log("patientId: ", patientId);
    return updatePatient;
}

exports.delete = async function(patientId) {
    let eliminatePatient = await Patient.deleteOne({_id:patientId});
    return eliminatePatient;
}

exports.filterPatientsByCity = async function (city) {
    let patientsByCity = await Patient.find({city:city});
    return patientsByCity;
}

exports.filterPatientsByDiagnosis = async function (diagnosis) {
    let patientsByDiagnosis = await Patient.find({"medicalHistory.diagnosis": diagnosis});
    return patientsByDiagnosis;
}

exports.filterPatientsBySpeacialistAndDate = async function (specialist, sDate,fDate) {
    let patientsBySpeacialistAndDate = await Patient.find({
        medicalHistory: {
            $elemMatch: {
                specialist: specialist,
                date: {
                    $gte: new Date(sDate),
                    $lte: new Date(fDate)
                }
            }
        }
       
    }
     );
    return patientsBySpeacialistAndDate;
}

exports.addPatientHistory = async function (patientId, medicalRecord) {
    let patientHistory = await Patient.findOneAndUpdate({_id:patientId},
        {$push: {medicalHistory:medicalRecord}}, {new:true});
    return patientHistory;
}
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// SAMPLE DATA

let patients = [
    { id: 1, fname: "John", lname: "Smith", age: 35, email: "john@example.com", phone: "0812345671" },
    { id: 2, fname: "Sarah", lname: "Jones", age: 28, email: "sarah@example.com", phone: "0812345672" },
    { id: 3, fname: "Mike", lname: "Brown", age: 52, email: "mike@example.com", phone: "0812345673" }
];

let doctors = [
    { id: 1, fname: "Dr. Emily", lname: "Clark", specialization: "Cardiology", email: "emily@hospital.com", phone: "0891111111" },
    { id: 2, fname: "Dr. James", lname: "Wilson", specialization: "Neurology", email: "james@hospital.com", phone: "0892222222" },
    { id: 3, fname: "Dr. Lisa", lname: "Taylor", specialization: "Pediatrics", email: "lisa@hospital.com", phone: "0893333333" }
];

let appointments = [
    { id: 1, patientId: 1, doctorId: 1, date: "2026-05-01", status: "scheduled" },
    { id: 2, patientId: 2, doctorId: 3, date: "2026-05-02", status: "scheduled" },
    { id: 3, patientId: 1, doctorId: 2, date: "2026-05-03", status: "completed" }
];

// ROOT ROUTE

app.get('/', (req, res) => {
    res.status(200).send('Hospital API is ready');
});

// PATIENTS ROUTES

app.get('/patients', (req, res) => {
    res.status(200).json(patients);
});

app.get('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const patient = patients.find(p => p.id === id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.status(200).json(patient);
});

app.post('/patients', (req, res) => {
    const newPatient = req.body;
    patients.push(newPatient);
    res.status(201).json(newPatient);
});

app.put('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = patients.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: 'Patient not found' });
    patients[index] = { ...patients[index], ...req.body };
    res.status(200).json(patients[index]);
});

app.delete('/patients/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = patients.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: 'Patient not found' });
    patients.splice(index, 1);
    res.status(200).json({ message: `Patient with ID ${id} deleted successfully` });
});


// DOCTORS ROUTES

app.get('/doctors', (req, res) => {
    res.status(200).json(doctors);
});

app.get('/doctors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const doctor = doctors.find(d => d.id === id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.status(200).json(doctor);
});

app.post('/doctors', (req, res) => {
    const newDoctor = req.body;
    doctors.push(newDoctor);
    res.status(201).json(newDoctor);
});

app.put('/doctors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = doctors.findIndex(d => d.id === id);
    if (index === -1) return res.status(404).json({ message: 'Doctor not found' });
    doctors[index] = { ...doctors[index], ...req.body };
    res.status(200).json(doctors[index]);
});

app.delete('/doctors/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = doctors.findIndex(d => d.id === id);
    if (index === -1) return res.status(404).json({ message: 'Doctor not found' });
    doctors.splice(index, 1);
    res.status(200).json({ message: `Doctor with ID ${id} deleted successfully` });
});


// APPOINTMENTS ROUTES


app.get('/appointments', (req, res) => {
    const detailed = appointments.map(a => {
        const patient = patients.find(p => p.id === a.patientId);
        const doctor = doctors.find(d => d.id === a.doctorId);
        return { id: a.id, patient, doctor, date: a.date, status: a.status };
    });
    res.status(200).json(detailed);
});

app.get('/appointments/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const appointment = appointments.find(a => a.id === id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    const patient = patients.find(p => p.id === appointment.patientId);
    const doctor = doctors.find(d => d.id === appointment.doctorId);
    res.status(200).json({ id: appointment.id, patient, doctor, date: appointment.date, status: appointment.status });
});

app.post('/appointments', (req, res) => {
    const newAppointment = req.body;
    appointments.push(newAppointment);
    res.status(201).json(newAppointment);
});

app.put('/appointments/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = appointments.findIndex(a => a.id === id);
    if (index === -1) return res.status(404).json({ message: 'Appointment not found' });
    appointments[index] = { ...appointments[index], ...req.body };
    res.status(200).json(appointments[index]);
});

app.delete('/appointments/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = appointments.findIndex(a => a.id === id);
    if (index === -1) return res.status(404).json({ message: 'Appointment not found' });
    appointments.splice(index, 1);
    res.status(200).json({ message: `Appointment with ID ${id} deleted successfully` });
});


// NESTED ROUTES

app.get('/patients/:id/appointments', (req, res) => {
    const patientId = parseInt(req.params.id);
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    const patientAppointments = appointments.filter(a => a.patientId === patientId);
    res.status(200).json(patientAppointments);
});

app.get('/doctors/:id/appointments', (req, res) => {
    const doctorId = parseInt(req.params.id);
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    const doctorAppointments = appointments.filter(a => a.doctorId === doctorId);
    res.status(200).json(doctorAppointments);
});

// START SERVER

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
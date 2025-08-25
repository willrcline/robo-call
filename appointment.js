export async function createAppointment(event) {
  const appointmentId = Math.random().toString(36).substr(2, 9);

  return {
    statusCode: 201,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify({
      message: "Appointment created successfully",
      appointmentId: appointmentId,
      timestamp: new Date().toISOString(),
    }),
  };
}

export async function getAppointment(event) {
  const mockAppointment = {
    appointmentId: "abc123def",
    patientName: "John Doe",
    date: "2024-01-15",
    time: "10:00 AM",
    status: "confirmed",
  };

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify({
      appointment: mockAppointment,
    }),
  };
}

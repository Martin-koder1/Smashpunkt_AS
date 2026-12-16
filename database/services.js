// setter opp en funksjon som setter inn data i klienttabellen i databasen
async function insertIntoClientDatabase(connection, inputData) {
    const query = "INSERT INTO klienter (fornavn, etternavn, brukernavn, email, passord) VALUES (?, ?, ?, ?, ?)";
    return await connection.execute(query, [
        inputData.fornavn,
        inputData.etternavn,
        inputData.brukernavn,
        inputData.email,
        inputData.passord
    ]);
} 

////Dette er for å eksportere funksjonen, så den kan bli koblet sammen med app.js filen min
module.exports = { insertIntoClientDatabase };

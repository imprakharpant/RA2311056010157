const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcDE4NzVAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzY5OTgyOSwiaWF0IjoxNzc3Njk4OTI5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTM3NWI1ZjYtMjI3My00YjFhLWE2YmMtMjBlOTJjNDMzMWYwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwic3ViIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIn0sImVtYWlsIjoicHAxODc1QHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicHJha2hhciBwYW50Iiwicm9sbE5vIjoicmEyMzExMDU2MDEwMTU3IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiOGZjOGMyMGItM2FlMS00ZmRiLTk1NzgtNWQ5NTQ1MWRhYWNiIiwiY2xpZW50U2VjcmV0IjoiRWthaGZ0WWZqUHFTVHFodSJ9.ri4WSRK6rF6_wtQUHR_t2M8564U1O4nzi_TCWDABVQU";

async function Log(stack, level, packageName, message) {
  try {
    await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });
  } catch (error) {}
}

module.exports = Log;
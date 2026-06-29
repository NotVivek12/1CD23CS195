
const LOG_URL = "http://4.224.186.213/evaluation-service/logs";

// const TOKEN = process.env.TOKEN;
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2aXZlay4yM2NzZUBjYW1icmlkZ2UuZWR1LmluIiwiZXhwIjoxNzgyNzE4NDQ2LCJpYXQiOjE3ODI3MTc1NDYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIyZDNkMzZhMi1mODljLTRlYTMtYTMzNi1lMzI2MzA1MGQzYWEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ2aXZlayB1cGFkaGF5YXkiLCJzdWIiOiJmZjk3M2RiYS05M2U1LTRmZTgtYjM3Yi0zY2YwMzU1NDUxNGIifSwiZW1haWwiOiJ2aXZlay4yM2NzZUBjYW1icmlkZ2UuZWR1LmluIiwibmFtZSI6InZpdmVrIHVwYWRoYXlheSIsInJvbGxObyI6IjFjZDIzY3MxOTUiLCJhY2Nlc3NDb2RlIjoiQXBucFRtIiwiY2xpZW50SUQiOiJmZjk3M2RiYS05M2U1LTRmZTgtYjM3Yi0zY2YwMzU1NDUxNGIiLCJjbGllbnRTZWNyZXQiOiJSVE5Cc0hIaHJrZnJ3c2tKIn0.dJJgtmv1O0tYn7bX3wr1eLrzjWZuxZod0XwJwMDxNcQ";

async function Log(
  stack= "backend"|"frontend",
  level= "debug"|"info"|"warn"|"error"|"fatal",
  pkg= "db"|"cache"|"controller"|"cron_job"|"db"|"domain"|"handler"|"repository"|"route"|"service",
  message= string
) {
  try {
    const response = await fetch(LOG_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Response:", data);

    return data;
  } catch (err) {
    console.error(err);
  }
}

(async () => {
  await Log("backend","debug","db","Logger test successful");
})();
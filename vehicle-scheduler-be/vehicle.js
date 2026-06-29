const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2aXZlay4yM2NzZUBjYW1icmlkZ2UuZWR1LmluIiwiZXhwIjoxNzgyNzE2NzQ4LCJpYXQiOjE3ODI3MTU4NDgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmZjA3YWYwMi0wMGZlLTQ4NDUtYWZlYS01M2UzYTYxYjgzMmYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJ2aXZlayB1cGFkaGF5YXkiLCJzdWIiOiJmZjk3M2RiYS05M2U1LTRmZTgtYjM3Yi0zY2YwMzU1NDUxNGIifSwiZW1haWwiOiJ2aXZlay4yM2NzZUBjYW1icmlkZ2UuZWR1LmluIiwibmFtZSI6InZpdmVrIHVwYWRoYXlheSIsInJvbGxObyI6IjFjZDIzY3MxOTUiLCJhY2Nlc3NDb2RlIjoiQXBucFRtIiwiY2xpZW50SUQiOiJmZjk3M2RiYS05M2U1LTRmZTgtYjM3Yi0zY2YwMzU1NDUxNGIiLCJjbGllbnRTZWNyZXQiOiJSVE5Cc0hIaHJrZnJ3c2tKIn0.VQriq6qttk3m6mfnN1hRh8p_IAWCsdr0jdXzT9quRe0"
// const token = process.env.TOKEN

async function depots() {
    const response = await fetch("http://4.224.186.213/evaluation-service/depots", {
        method: "GET",
        headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        }
    })

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Response:", data);

    return data;
}

async function vehicles() {
    const response = await fetch("http://4.224.186.213/evaluation-service/vehicles", {
        method: "GET",
        headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        }
    })

    console.log("Status:", response.status);

    const data = await response.json();

    console.log("Response:", data);

    return data;
}

(async () => {await depots()}) ();
(async () => {await vehicles()}) ();
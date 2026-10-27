(async () => {
    try {
        const response = await fetch (`https://api.adzuna.com/v1/api/jobs/us/search/1?app_id=${process.env.adzuna_id_key}&app_key=${process.env.adzuna_api_key}`);

        console.log(response.status);

        const data = await response.json();

        console.log(data.results[0]);

    } catch (error) {
        console.error(error);
    }
})();
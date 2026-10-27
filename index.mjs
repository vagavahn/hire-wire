(async () => {
    try {
        const response = await fetch ('https://api.adzuna.com/v1/api/jobs/us/search/1?app_id=${process.env.adzuna_id_key}&app_key=${process.env.adzuna_api_key}');

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.error(error);
    }
})();
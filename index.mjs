import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.mysql_host,
  port: process.env.mysql_port,
  user: process.env.mysql_user,
  password: process.env.hirewire_db_key,
  database: process.env.mysql_db,
  waitForConnections: true,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true

});

try {
  //const [insert] = await pool.query("INSERT INTO job_listings (job_id, date_emailed, title, company, redirect_url, first_seen) VALUES (5997111483, NOW(), 'Software Engineer', 'Sittercity', 'https://www.adzuna.com/land/ad/5997111483?se=3qnbbrj58RGdMLHS8Wu_gw&utm_medium=api&utm_source=46edf923&v=617A09DAFAEF87C358E629F01FD10EEC58085738', NOW());");
  const [rows] = await pool.query("SELECT * FROM job_listings LIMIT 1;");
    console.log('TABLE CONTENTS: ');
    console.log(rows);
} catch (e) {
  console.error(e);
} finally {
  pool.end();
}

/*(async () => {
    try {
        const response = await fetch (`https://api.adzuna.com/v1/api/jobs/us/search/1?app_id=${process.env.adzuna_app_id}&app_key=${process.env.adzuna_api_key}&results_per_page=3&title_only=junior%20software%20developer&full_time=1`);

        console.log('API RESPONSE STATUS: ' + response.status);

        const data = await response.json();

        console.log('Results length: ' + data.results.length + '\n');
        
        for(let i = 0; i < data.results.length; i++){

            console.log('Listing ' + count + '\n');
            console.log('Job Title: ' + data.results[i].title + '\n');
            console.log('Job Description: ' + data.results[i].description  + '\n');
            console.log('Job Type: ' + data.results[i].contract_time);
            console.log('Job Max Salary: ' + data.results[i].salary_max);
            console.log('Job Location: ' + data.results[i].location.area[2] + ', ' + data.results[i].location.area[1] + '\n');
            console.log('Job Listing: ' + data.results[i].redirect_url);

        }

    } catch (error) {
        console.error(error);
    }
})();*/

const { MongoClient } = require('mongodb')

const uri = "mongodb://localhost:27017";

const client = new MongoClient(uri);

// Connect to database and fetch data
async function run() {
    
    try {

        console.log("Yhdistetään tietokantaan...");
        await client.connect();
        console.log("Yhteys muodostettu!");

        const collection = client.db("blog").collection("posts");

        const pipeline = [
            {
                '$match': {
                    'likes': {
                        '$gt': 3
                    }
                }
            }, {
                '$sort': {
                    'likes': -1
                }
            }, {
                '$project': {
                    'title': 1, 
                    'body': 1, 
                    'likes': 1
                }
            }
        ]   

        const agg = await collection.aggregate(pipeline).toArray();

        console.log(agg);

    } catch (error) {

        console.log("Tapahtui seuraava virhe: ", error)

    } finally {
        // close connection
        client.close();
        console.log("Yhteys suljettu!");

    }
}

run();

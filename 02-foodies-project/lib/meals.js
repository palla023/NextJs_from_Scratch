import sql from 'better-sqlite3';
import xss from 'xss';
import slugify from 'slugify';
import fs from 'node:fs';

//establish a connection to the database using the path to the database file (meals.db)
const db = sql('meals.db');

export async function getMeals() {
    //prepare a statement to select all meals from the database
    //db is an object that has a prepare method that returns a statement object
    //prepare method takes a SQL query as an argument and returns a statement object
    //statement object has an all method that executes the query and returns the results
    //all method returns an array of objects, each object representing a row in the result set
    //each object has properties for each column in the result set
    //each property has the value of the column for that row
    //each property is named after the column in the result set
    //each property is a string

    //await is used to wait for the statement to be executed
    //throw an error if the statement fails to execute
    // throw new Error('Failed to fetch meals');
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const stmt = db.prepare('SELECT * FROM meals'); //SELECT * FROM meals is the SQL query to select all meals from the database
    //execute the statement and return the results
    return stmt.all(); //stmt.all() is the method to execute the statement and return the results
}

export function getMeal(slug) {
    return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export async function saveMeal(meal) {
    meal.slug = slugify(meal.title, { lower: true });
    meal.instructions = xss(meal.instructions);

    /*
    formData.get('image') returns a File object (file input nundi), not a string path or name.

    File object looks roughly like this:

    .name -> "my-food.jpg" (original filename)
    .arrayBuffer() -> actual image bytes (binary data)
    .type -> "image/jpeg" etc.
    So meal.image = whole uploaded file (data + metadata). It's not automatically "something.jpg".
    */
   
    const extension = meal.image.name.split('.').pop();
    const fileName = `${meal.slug}.${extension}`;

    //Think of it as: “Open public/images/my-pasta.jpg for writing.”
    const stream = fs.createWriteStream(`public/images/${fileName}`);
    const bufferedImage = await meal.image.arrayBuffer();

    stream.write(Buffer.from(bufferedImage), (error) => {
        if (error) {
            throw new Error('Saving image failed!');
        }
    });

    meal.image = `/images/${fileName}`;

    db.prepare(`
      INSERT INTO meals
        (title, summary, instructions, creator, creator_email, image, slug)
      VALUES (
        @title,
        @summary,
        @instructions,
        @creator,
        @creator_email,
        @image,
        @slug
      )
    `).run(meal);
}

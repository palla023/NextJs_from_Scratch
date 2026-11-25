import Image from 'next/image';
import classes from './page.module.css';
import {getMeal} from '@/lib/meals';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params}) {

    const meal = await getMeal(params.mealslug);
    if (!meal) {
        notFound();
    }
    return {
        title: meal.title,
        description: meal.summary,
    }
}

export default function MealDetailPage({ params }) {
    //here we are getting the meal data from the database
    //to pass the slug to the getMeal function, we need to use the params object
    //params is an object that contains the dynamic route parameters
    //params.mealslug is the slug of the meal     
    const meal =  getMeal(params.mealslug);
    if (!meal) {
        notFound();
    }
    // console.log(meal);
    // console.log(params.mealslug);

    meal.instructions = meal.instructions.replace(/\n/g, '<br />');

    return (
        <>
            <header className={classes.header}>
                <div className={classes.image}>
                    <Image src={meal.image} alt={meal.title} fill className={classes.image} />
                </div>
                <div className={classes.headerText}>
                    <h1>{meal.title}</h1>
                    <p className={classes.creator}>
                        <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
                    </p>
                    <p className={classes.summary}>{meal.summary}</p>
                </div>
            </header>

            <main className={classes.main}>
                <p className={classes.instructions} dangerouslySetInnerHTML={{ __html: meal.instructions }} />
            </main>
        </>
    );
}
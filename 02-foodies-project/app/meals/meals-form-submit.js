'use client';
import { useFormStatus } from "react-dom";

export default function MealsFormSubmit() {
    const {pending } =  useFormStatus();

    return (
        <button disabled={pending}>
            {pending ? 'Submitting...' : 'Share Meal'} {/* If the form is pending, show "Saving...". Otherwise, show "Save". */}
        </button>
    )
}
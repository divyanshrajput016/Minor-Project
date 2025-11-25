import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Plus, Trash2 } from 'lucide-react';

export default function Calculator() {
    const [foods, setFoods] = useState([]);
    const [input, setInput] = useState({ name: '', protein: '', carbs: '', fat: '' });
    const containerRef = useRef();

    useGSAP(() => {
        gsap.from(containerRef.current, {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    }, { scope: containerRef });

    const addFood = (e) => {
        e.preventDefault();
        if (!input.name || !input.protein || !input.carbs || !input.fat) return;

        const newFood = {
            id: Date.now(),
            name: input.name,
            protein: parseFloat(input.protein),
            carbs: parseFloat(input.carbs),
            fat: parseFloat(input.fat)
        };

        setFoods([...foods, newFood]);
        setInput({ name: '', protein: '', carbs: '', fat: '' });
    };

    const removeFood = (id) => {
        setFoods(foods.filter(f => f.id !== id));
    };

    const totals = foods.reduce((acc, food) => ({
        protein: acc.protein + food.protein,
        carbs: acc.carbs + food.carbs,
        fat: acc.fat + food.fat,
        calories: acc.calories + (food.protein * 4) + (food.carbs * 4) + (food.fat * 9)
    }), { protein: 0, carbs: 0, fat: 0, calories: 0 });

    // Simple progress bar component
    const NutrientBar = ({ label, value, max, color }) => (
        <div className="mb-4">
            <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-300">{label}</span>
                <span className="text-sm font-medium text-white">{value.toFixed(1)}g</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div
                    className={`h-2.5 rounded-full ${color}`}
                    style={{ width: `${Math.min((value / max) * 100, 100)}%`, transition: 'width 0.5s ease-out' }}
                ></div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 container mx-auto text-white">
            <h1 className="text-4xl font-bold text-center mb-10 text-gym-red">Nutrition Calculator</h1>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="bg-gym-dark p-6 rounded-lg border border-gym-gray">
                    <h2 className="text-2xl font-bold mb-6">Add Food</h2>
                    <form onSubmit={addFood} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Food Name</label>
                            <input
                                type="text"
                                value={input.name}
                                onChange={e => setInput({ ...input, name: e.target.value })}
                                className="w-full bg-gym-black border border-gym-gray rounded p-2 focus:border-gym-red focus:outline-none"
                                placeholder="e.g., Chicken Breast"
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Protein (g)</label>
                                <input
                                    type="number"
                                    value={input.protein}
                                    onChange={e => setInput({ ...input, protein: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 focus:border-gym-red focus:outline-none"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Carbs (g)</label>
                                <input
                                    type="number"
                                    value={input.carbs}
                                    onChange={e => setInput({ ...input, carbs: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 focus:border-gym-red focus:outline-none"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Fat (g)</label>
                                <input
                                    type="number"
                                    value={input.fat}
                                    onChange={e => setInput({ ...input, fat: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 focus:border-gym-red focus:outline-none"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-gym-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center gap-2 transition-colors"
                        >
                            <Plus size={20} /> Add Food
                        </button>
                    </form>

                    {/* Food List */}
                    <div className="mt-8">
                        <h3 className="text-xl font-bold mb-4">Today's Meals</h3>
                        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                            {foods.length === 0 && <p className="text-gray-500 text-center">No foods added yet.</p>}
                            {foods.map(food => (
                                <div key={food.id} className="flex justify-between items-center bg-gym-black p-3 rounded border border-gym-gray">
                                    <div>
                                        <div className="font-medium">{food.name}</div>
                                        <div className="text-xs text-gray-400">P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g</div>
                                    </div>
                                    <button onClick={() => removeFood(food.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results Section */}
                <div className="bg-gym-dark p-6 rounded-lg border border-gym-gray h-fit sticky top-24">
                    <h2 className="text-2xl font-bold mb-6">Daily Summary</h2>

                    <div className="text-center mb-8">
                        <div className="text-5xl font-bold text-gym-red mb-2">{Math.round(totals.calories)}</div>
                        <div className="text-gray-400">Total Calories</div>
                    </div>

                    <div className="space-y-6">
                        <NutrientBar label="Protein" value={totals.protein} max={200} color="bg-blue-500" />
                        <NutrientBar label="Carbohydrates" value={totals.carbs} max={300} color="bg-green-500" />
                        <NutrientBar label="Fats" value={totals.fat} max={100} color="bg-yellow-500" />
                    </div>

                    <div className="mt-8 p-4 bg-gym-black rounded border border-gym-gray">
                        <h3 className="font-bold mb-2 text-gym-red">Nutrition Tip</h3>
                        <p className="text-sm text-gray-400">
                            Aim for 1.6-2.2g of protein per kg of body weight if you're trying to build muscle.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

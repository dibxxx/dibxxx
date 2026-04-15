import { useMemo, useState } from "react";

export default function GymWorkoutPlanner() {
  const workoutDays = useMemo(
    () => [
      {
        day: 1,
        focus: "Random Focus 1",
        exercises: [
          {
            name: "Bench Press",
            sets: "3 x 12",
            description:
              "A classic chest movement that also trains the shoulders and triceps. Keep your feet planted, control the bar, and press with steady form.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Incline Dumbbell Press",
            sets: "3 x 12",
            description:
              "Targets the upper chest with a deeper stretch than a barbell variation. Lower slowly and avoid flaring the elbows too much.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Cable Fly",
            sets: "3 x 12",
            description:
              "A controlled chest isolation exercise. Focus on squeezing the chest at the center and keeping tension through the full motion.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Push Ups",
            sets: "3 x 12",
            description:
              "A bodyweight press movement that trains chest, shoulders, and triceps. Keep your body straight and lower with control.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
        ],
      },
      {
        day: 2,
        focus: "Random Focus 2",
        exercises: [
          {
            name: "Pull Ups",
            sets: "3 x 12",
            description:
              "A strong back-building movement that mainly targets the lats and upper back. Avoid swinging and pull your chest upward.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Barbell Row",
            sets: "3 x 12",
            description:
              "Builds thickness in the back. Keep a stable torso angle and pull the bar toward your lower chest or upper abs.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Lat Pulldown",
            sets: "3 x 12",
            description:
              "Useful for developing the lats with controlled form. Pull the bar to the upper chest without leaning back too much.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Hammer Curl",
            sets: "3 x 12",
            description:
              "Targets the biceps and brachialis with a neutral grip. Keep your elbows tucked and avoid using momentum.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
        ],
      },
      {
        day: 3,
        focus: "Random Focus 3",
        exercises: [
          {
            name: "Squat",
            sets: "3 x 12",
            description:
              "A key lower-body compound exercise. Brace your core, keep your chest up, and push through the mid-foot.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Leg Press",
            sets: "3 x 12",
            description:
              "Great for training quads and glutes with support from the machine. Lower the sled with control and avoid locking the knees hard.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Romanian Deadlift",
            sets: "3 x 12",
            description:
              "Focuses on hamstrings and glutes. Hinge at the hips, keep the bar close to the legs, and maintain a flat back.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Calf Raises",
            sets: "3 x 12",
            description:
              "An isolation movement for calf development. Use a slow stretch at the bottom and a strong squeeze at the top.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
        ],
      },
      {
        day: 4,
        focus: "Random Focus 4",
        exercises: [
          {
            name: "Shoulder Press",
            sets: "3 x 12",
            description:
              "A compound shoulder movement that targets the front and side delts. Press overhead smoothly and avoid over-arching the back.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Lateral Raise",
            sets: "3 x 12",
            description:
              "A side-delt isolation exercise for building shoulder width. Raise with control and stop around shoulder level.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Rear Delt Fly",
            sets: "3 x 12",
            description:
              "Targets the rear delts and upper back. Keep the movement clean and focus on opening the arms wide.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Shrugs",
            sets: "3 x 12",
            description:
              "Builds the upper traps. Lift the shoulders straight up, pause briefly, and lower with control.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
        ],
      },
      {
        day: 5,
        focus: "Random Focus 5",
        exercises: [
          {
            name: "Deadlift",
            sets: "3 x 12",
            description:
              "A full-body strength movement that heavily trains the posterior chain. Brace hard, keep the bar close, and drive through the floor.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Chest Press",
            sets: "3 x 12",
            description:
              "A machine-based pressing movement that allows controlled chest training. Keep the shoulder blades stable while pressing.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Seated Row",
            sets: "3 x 12",
            description:
              "A rowing variation for mid-back development. Pull toward the torso and avoid rounding the shoulders forward.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
          {
            name: "Plank Hold",
            sets: "3 x 30s",
            description:
              "A core stability exercise. Keep your body in a straight line and avoid letting the hips sag.",
            videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          },
        ],
      },
    ],
    []
  );

  const [selectedExercise, setSelectedExercise] = useState({
    day: 1,
    exerciseIndex: 0,
  });

  const activeDay =
    workoutDays.find((item) => item.day === selectedExercise.day) ?? workoutDays[0];
  const activeExercise =
    activeDay.exercises[selectedExercise.exerciseIndex] ?? activeDay.exercises[0];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-[1800px] px-4 py-8 md:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-neutral-400">
              Team Workout Planner
            </p>
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Gym Schedule Board
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-neutral-400 md:text-base">
              Click any exercise to open its details, description, and embedded
              training video. You can replace all placeholders later with your own
              plan.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:flex">
            <button className="rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm font-medium text-neutral-200 shadow-lg shadow-black/20 transition hover:border-neutral-700 hover:bg-neutral-800">
              Edit Plan
            </button>
            <button className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black shadow-lg transition hover:scale-[1.02]">
              Share With Team
            </button>
          </div>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-3 xl:grid-cols-5">
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Total Days
            </p>
            <p className="mt-2 text-3xl font-bold">5</p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Workout Type
            </p>
            <p className="mt-2 text-lg font-semibold">Mixed Split</p>
          </div>
          <div className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Active Exercise
            </p>
            <p className="mt-2 text-lg font-semibold">{activeExercise.name}</p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
          <div className="grid gap-5 xl:grid-cols-5">
            {workoutDays.map((dayItem) => (
              <div
                key={dayItem.day}
                className="group rounded-[28px] border border-neutral-800 bg-gradient-to-b from-neutral-900 to-neutral-950 p-4 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-neutral-700"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">
                      Workout Day
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">Day {dayItem.day}</h2>
                  </div>
                  <span className="rounded-full border border-neutral-700 bg-neutral-800 px-3 py-1 text-xs text-neutral-300">
                    Rename later
                  </span>
                </div>

                <div className="mb-4 rounded-2xl border border-dashed border-neutral-700 bg-neutral-900/80 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
                    Main Focus
                  </p>
                  <p className="mt-2 text-base font-semibold text-neutral-200">
                    {dayItem.focus}
                  </p>
                </div>

                <div className="space-y-3">
                  {dayItem.exercises.map((exercise, exerciseIndex) => {
                    const isActive =
                      selectedExercise.day === dayItem.day &&
                      selectedExercise.exerciseIndex === exerciseIndex;

                    return (
                      <button
                        key={exerciseIndex}
                        onClick={() =>
                          setSelectedExercise({
                            day: dayItem.day,
                            exerciseIndex,
                          })
                        }
                        className={`w-full rounded-2xl border p-3 text-left transition ${
                          isActive
                            ? "border-white bg-white text-black shadow-lg"
                            : "border-neutral-800 bg-neutral-900/80 text-white hover:border-neutral-700 hover:bg-neutral-900"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p
                              className={`text-xs ${
                                isActive ? "text-neutral-700" : "text-neutral-500"
                              }`}
                            >
                              Exercise {exerciseIndex + 1}
                            </p>
                            <p className="text-sm font-medium">{exercise.name}</p>
                          </div>
                          <span
                            className={`rounded-xl px-2 py-1 text-xs ${
                              isActive
                                ? "bg-black text-white"
                                : "bg-neutral-800 text-neutral-400"
                            }`}
                          >
                            {exercise.sets}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 rounded-2xl border border-neutral-800 bg-neutral-900/70 p-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
                    Notes
                  </p>
                  <p className="mt-2 text-sm text-neutral-400">
                    Click an exercise to open its description and video on the side.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="xl:sticky xl:top-6 xl:h-fit">
            <div className="rounded-[28px] border border-neutral-800 bg-neutral-900/80 p-5 shadow-2xl shadow-black/20 backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                Exercise Details
              </p>
              <h3 className="mt-3 text-2xl font-bold">{activeExercise.name}</h3>
              <p className="mt-2 text-sm text-neutral-400">
                Day {activeDay.day} • {activeExercise.sets}
              </p>

              <div className="mt-5 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
                  Description
                </p>
                <p className="mt-3 text-sm leading-6 text-neutral-300">
                  {activeExercise.description}
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.22em] text-neutral-500">
                    Training Video
                  </p>
                  <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400">
                    YouTube Embed
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-black">
                  <iframe
                    className="aspect-video w-full"
                    src={activeExercise.videoUrl}
                    title={`${activeExercise.name} video`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

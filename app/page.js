'use client';
import { useState, useEffect } from 'react';

export default function WorkoutTrainer() {
  const [currentExercise, setCurrentExercise] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [workoutComplete, setWorkoutComplete] = useState(false);
  const [restMode, setRestMode] = useState(false);

  const exercises = [
    { name: 'Goblet Squats', duration: 60, reps: '15 reps', target: 'Legs, Glutes, Core' },
    { name: 'Rest', duration: 20 },
    { name: 'Dumbbell Floor Press', duration: 60, reps: '12-15 reps', target: 'Chest, Shoulders, Triceps' },
    { name: 'Rest', duration: 20 },
    { name: 'Bent-Over Rows', duration: 60, reps: '12-15 reps', target: 'Back, Biceps' },
    { name: 'Rest', duration: 20 },
    { name: 'Dumbbell Romanian Deadlifts', duration: 60, reps: '12 reps', target: 'Hamstrings, Glutes, Lower Back' },
    { name: 'Rest', duration: 20 },
    { name: 'Dumbbell Shoulder Press', duration: 60, reps: '10-12 reps', target: 'Shoulders, Triceps' },
    { name: 'Rest', duration: 20 },
    { name: 'Dumbbell Lunges', duration: 60, reps: '10 each leg', target: 'Legs, Glutes' },
    { name: 'Rest', duration: 20 },
    { name: 'Renegade Rows', duration: 60, reps: '10 each side', target: 'Core, Back, Shoulders' },
    { name: 'Rest', duration: 20 },
    { name: 'Dumbbell Bicep Curls', duration: 45, reps: 'Max reps', target: 'Biceps' },
    { name: 'Rest', duration: 15 },
    { name: 'Overhead Tricep Extension', duration: 45, reps: 'Max reps', target: 'Triceps' }
  ];

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      if (currentExercise < exercises.length - 1) {
        setCurrentExercise(prev => prev + 1);
        setTimeLeft(exercises[currentExercise + 1].duration);
        setRestMode(exercises[currentExercise + 1].name === 'Rest');
      } else {
        setIsActive(false);
        setWorkoutComplete(true);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, currentExercise]);

  const startWorkout = () => {
    setIsActive(true);
    setCurrentExercise(0);
    setTimeLeft(exercises[0].duration);
    setWorkoutComplete(false);
    setRestMode(false);
  };

  const pauseWorkout = () => {
    setIsActive(!isActive);
  };

  const resetWorkout = () => {
    setIsActive(false);
    setCurrentExercise(0);
    setTimeLeft(0);
    setWorkoutComplete(false);
    setRestMode(false);
  };

  const skipExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(prev => prev + 1);
      setTimeLeft(exercises[currentExercise + 1].duration);
      setRestMode(exercises[currentExercise + 1].name === 'Rest');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = exercises.reduce((acc, ex) => acc + ex.duration, 0);
  const elapsedTime = exercises.slice(0, currentExercise).reduce((acc, ex) => acc + ex.duration, 0) +
                      (exercises[currentExercise]?.duration - timeLeft);
  const progress = (elapsedTime / totalTime) * 100;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '30px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '10px', color: '#333' }}>
            15-Minute Full Body Workout
          </h1>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px', fontSize: '14px' }}>
            5kg Dumbbells • Muscle Growth • Strength • Aesthetics
          </p>

          {!isActive && !workoutComplete && timeLeft === 0 && (
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{ background: '#f7fafc', padding: '20px', borderRadius: '12px', marginBottom: '20px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Workout Overview</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', textAlign: 'left', fontSize: '14px' }}>
                  <div>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Duration:</strong> ~15 minutes</p>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Equipment:</strong> 5kg dumbbells</p>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Exercises:</strong> 8 movements</p>
                  </div>
                  <div>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Focus:</strong> Full body</p>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Intensity:</strong> Moderate</p>
                    <p style={{ color: '#666', marginBottom: '5px' }}><strong>Rest:</strong> 15-20s between</p>
                  </div>
                </div>
              </div>
              <button
                onClick={startWorkout}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '15px 50px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  borderRadius: '50px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 10px 25px rgba(102,126,234,0.4)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Start Workout
              </button>
            </div>
          )}

          {(isActive || timeLeft > 0) && !workoutComplete && (
            <div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ background: '#e2e8f0', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{
                    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                    height: '100%',
                    width: `${progress}%`,
                    transition: 'width 1s linear'
                  }} />
                </div>
              </div>

              <div style={{
                background: restMode ? '#fef3c7' : '#dbeafe',
                padding: '40px',
                borderRadius: '15px',
                textAlign: 'center',
                marginBottom: '20px',
                border: `3px solid ${restMode ? '#fbbf24' : '#3b82f6'}`
              }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                  Exercise {Math.floor(currentExercise / 2) + 1} of 8
                </div>
                <h2 style={{
                  fontSize: '36px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color: restMode ? '#b45309' : '#1e40af'
                }}>
                  {exercises[currentExercise].name}
                </h2>
                {!restMode && exercises[currentExercise].reps && (
                  <div>
                    <p style={{ fontSize: '18px', color: '#666', marginBottom: '5px' }}>
                      {exercises[currentExercise].reps}
                    </p>
                    <p style={{ fontSize: '14px', color: '#888' }}>
                      {exercises[currentExercise].target}
                    </p>
                  </div>
                )}
                <div style={{
                  fontSize: '72px',
                  fontWeight: 'bold',
                  marginTop: '20px',
                  color: restMode ? '#b45309' : '#1e40af',
                  fontFamily: 'monospace'
                }}>
                  {formatTime(timeLeft)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
                <button
                  onClick={pauseWorkout}
                  style={{
                    background: '#3b82f6',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  {isActive ? 'Pause' : 'Resume'}
                </button>
                <button
                  onClick={skipExercise}
                  style={{
                    background: '#6b7280',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Skip
                </button>
                <button
                  onClick={resetWorkout}
                  style={{
                    background: '#ef4444',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}
                >
                  Reset
                </button>
              </div>
            </div>
          )}

          {workoutComplete && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: '72px', marginBottom: '20px' }}>🎉</div>
              <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>
                Workout Complete!
              </h2>
              <p style={{ fontSize: '16px', color: '#666', marginBottom: '30px' }}>
                Great job! You've completed your 15-minute full body workout.
              </p>
              <button
                onClick={resetWorkout}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '15px 50px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  borderRadius: '50px',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 10px 25px rgba(102,126,234,0.4)'
                }}
              >
                Start New Workout
              </button>
            </div>
          )}

          {!isActive && !workoutComplete && timeLeft === 0 && (
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>
                Exercise List:
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {exercises.filter(ex => ex.name !== 'Rest').map((exercise, idx) => (
                  <div key={idx} style={{
                    background: '#f7fafc',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ fontWeight: '600', color: '#333', marginBottom: '5px' }}>
                      {exercise.name}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      {exercise.reps} • {exercise.target}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '30px', background: '#fef3c7', padding: '20px', borderRadius: '10px', border: '2px solid #fbbf24' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', color: '#b45309' }}>
                  💡 Tips for Best Results:
                </h3>
                <ul style={{ fontSize: '14px', color: '#666', lineHeight: '1.8', marginLeft: '20px' }}>
                  <li>Focus on controlled movements over speed</li>
                  <li>Maintain proper form throughout each exercise</li>
                  <li>Do as many reps as possible within the time limit</li>
                  <li>Breathe steadily - exhale on exertion</li>
                  <li>If you can't be consistent all week, aim for 3-4 days minimum</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

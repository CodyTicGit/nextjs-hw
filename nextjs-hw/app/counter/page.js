import Counter from '../../components/Counter';

export default function CounterPage() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Counter Assignment</h1>
      <Counter incrementBy={1} buttonColor="#0070f3" />
      <Counter incrementBy={2} buttonColor="#2e7d32" />
    </main>
  );
}
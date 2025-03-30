const ProblemDescription = ({ question }) => {
  return (
    <div className="rounded-lg">
      <h2 className="text-lg font-semibold text-gray-700">문제</h2>
      <p className="mt-2 text-gray-600 whitespace-pre-wrap">{question}</p>
    </div>
  );
};

export default ProblemDescription;

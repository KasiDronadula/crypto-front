
import Chart from "react-google-charts";

const LineChart = ({ historicalData }) => {
  const data = [
    ["Date", "Price"],
    ...(historicalData?.prices || []).map((item) => [
      new Date(item[0]).toLocaleDateString(),
      item[1],
    ]),
  ];

  return (
    <Chart
      chartType="LineChart"
      data={data}
      height="100%"
      legendToggle
    />
  );
};

export default LineChart;

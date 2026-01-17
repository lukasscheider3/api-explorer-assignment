import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import type { CategoryCount } from '../types';

interface BarChartProps {
  data: CategoryCount[];
  onCategoryClick: (category: string) => void;
}

const BarChart: React.FC<BarChartProps> = ({ data, onCategoryClick }) => {
  const options: Highcharts.Options = {
    chart: {
      type: 'bar',
      backgroundColor: '#1a1a1a',
      style: {
        fontFamily: 'Inter, sans-serif'
      }
    },
    title: {
      text: 'API Entries by Category',
      style: {
        color: '#E0E0E0'
      }
    },
    xAxis: {
      categories: data.map(d => d.name),
      labels: {
        style: {
          color: '#A0A0A0'
        }
      },
      lineColor: '#444',
      tickColor: '#444'
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Number of Entries',
        style: {
          color: '#A0A0A0'
        }
      },
      labels: {
        style: {
          color: '#A0A0A0'
        }
      },
      gridLineColor: '#333'
    },
    legend: {
      enabled: false
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      style: {
        color: '#F0F0F0'
      },
      formatter: function () {
        return `<b>${this.x}</b><br/>Entries: ${this.y}`;
      }
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true,
          style: {
            color: '#E0E0E0',
            textOutline: 'none'
          }
        },
        borderColor: '#1a1a1a',
        point: {
            events: {
                click: function() {
                    onCategoryClick(this.category as string);
                }
            }
        },
        cursor: 'pointer'
      }
    },
    series: [{
      type: 'bar',
      name: 'Entries',
      data: data,
      color: '#32CD32'
    }],
    credits: {
        enabled: false
    }
  };

  return (
    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default BarChart;

import React, { useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import type { CategoryCount } from '../types';

interface PieChartProps {
  data: CategoryCount[];
  selectedCategory: string;
  onCategoryClick: (category: string) => void;
}

const PieChart: React.FC<PieChartProps> = ({ data, selectedCategory, onCategoryClick }) => {
  
  // Wir bereiten die Daten auf: Das ausgewählte Stück bekommt "sliced: true"
  const processedData = useMemo(() => {
    return data.map(item => ({
      name: item.name,
      y: item.y,
      sliced: item.name === selectedCategory, // Fährt das Stück aus
      selected: item.name === selectedCategory // Markiert es als ausgewählt
    }));
  }, [data, selectedCategory]);

  const options: Highcharts.Options = {
    chart: {
      type: 'pie',
      backgroundColor: '#1a1a1a',
      style: {
        fontFamily: 'Inter, sans-serif'
      },
      animation: {
        duration: 500
      }
    },
    title: {
      text: 'Category Distribution',
      style: {
        color: '#E0E0E0'
      }
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      style: {
        color: '#F0F0F0'
      }
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        slicedOffset: 20,
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.percentage:.1f} %',
          style: {
            color: '#E0E0E0',
            textOutline: 'none'
          }
        },
        borderColor: '#1a1a1a',
        point: {
            events: {
                click: function() {
                    if (this.name === selectedCategory) {
                        onCategoryClick('All');
                    } else {
                        onCategoryClick(this.name);
                    }
                }
            }
        }
      }
    },
    series: [{
      type: 'pie',
      name: 'Distribution',
      // Hier habe ich den @ts-expect-error entfernt, da er nicht mehr nötig ist
      data: processedData as any, 
    }],
    credits: {
        enabled: false
    }
  };

  return (
    <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700">
      {/* HIER WAR DER FEHLER: Die Variablen müssen in die Klammern */}
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default PieChart;
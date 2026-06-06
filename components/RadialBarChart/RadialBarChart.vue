<template>
  <client-only>
    <div class="chart-wrapper">
      <apexchart
        type="radialBar"
        height="120px"
        width="120px"
        :options="chartOptions"
        :series="series"
        class="elsa-chart mobile"
      />
      <apexchart
        type="radialBar"
        height="125px"
        width="125px"
        :options="chartOptions"
        :series="series"
        class="elsa-chart desktop"
      />
    </div>
  </client-only>
</template>

<script>
export default {
  components: {
    apexchart: () => import('vue-apexcharts')
  },
  props: {
    series: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    chartOptions () {
      const options = {
        chart: {
          type: 'radialBar'
        },
        plotOptions: {
          radialBar: {
            hollow: {
              size: '50%'
            },
            dataLabels: {
              name: {
                offsetY: 35,
                color: '#478DFF',
                lineHeight: '133%',
                fontWeight: '500',
                fontStyle: 'normal',
                fontFamily: 'SF Pro Display'
              },
              value: {
                offsetY: -10,
                color: '#27AE60',
                fontSize: '18px',
                fontWeight: 'bold',
                fontStyle: 'normal',
                fontFamily: 'SF Pro Display'
              }
            }
          }
        },
        fill: {
          colors: [function ({ value, seriesIndex, w }) {
            if (value < 40) {
              return '#fe0000'
            } else if (value < 80) {
              return '#FF9400'
            }
            return '#27AE60'
          }]
        },
        stroke: {
          lineCap: 'round'
        },
        labels: ['']
      }
      if (this.series[0] < 40) {
        options.plotOptions.radialBar.dataLabels.value.color = '#fe0000'
      } else if (this.series[0] < 80) {
        options.plotOptions.radialBar.dataLabels.value.color = '#FF9400'
      } else {
        options.plotOptions.radialBar.dataLabels.value.color = '#27AE60'
      }
      return options
    }
  }
}
</script>

<style lang="scss" scoped>
  .chart-wrapper {
    height: 90px;
    display: flex;
    flex-direction: column;

    .elsa-chart {
      margin-top: auto;
      margin-bottom: auto;
    }
  }
</style>

// Data Analytics - 100% Working
document.addEventListener("DOMContentLoaded", function () {
  // Check if on analytics page
  if (
    window.location.hash === "#analytics" ||
    document.querySelector("#analytics.content-section.active")
  ) {
    initCharts();
  }
});

function initCharts() {
  // Initialize all charts
  initServiceUsageChart();
  initGeoDistributionChart();
  initPeakHoursChart();
  initDeviceChart();

  // Start auto-update for charts
  startChartUpdates();
}

function initServiceUsageChart() {
  const ctx = document.getElementById("serviceUsageChart");
  if (!ctx) return;

  // Sample data for service usage
  const data = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    datasets: [
      {
        label: "Service Usage",
        data: [
          12000, 13500, 14200, 15100, 16300, 17800, 18500, 19200, 20100, 21500,
          22400, 23500,
        ],
        borderColor: "#4361ee",
        backgroundColor: "rgba(67, 97, 238, 0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const config = {
    type: "line",
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          mode: "index",
          intersect: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            drawBorder: false,
          },
          ticks: {
            callback: function (value) {
              return value.toLocaleString();
            },
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  };

  new Chart(ctx, config);
}

function initGeoDistributionChart() {
  const ctx = document.getElementById("geoDistributionChart");
  if (!ctx) return;

  // Sample data for geographic distribution
  const data = {
    labels: [
      "Indramayu Kota",
      "Jatibarang",
      "Kandanghaur",
      "Losarang",
      "Arahan",
      "Others",
    ],
    datasets: [
      {
        data: [35, 20, 15, 12, 10, 8],
        backgroundColor: [
          "#4361ee",
          "#3a0ca3",
          "#7209b7",
          "#f72585",
          "#4cc9f0",
          "#f8961e",
        ],
        borderWidth: 2,
        borderColor: "#ffffff",
      },
    ],
  };

  const config = {
    type: "doughnut",
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "right",
          labels: {
            padding: 20,
            usePointStyle: true,
          },
        },
      },
      cutout: "60%",
    },
  };

  new Chart(ctx, config);
}

function initPeakHoursChart() {
  const ctx = document.getElementById("peakHoursChart");
  if (!ctx) return;

  // Sample data for peak hours
  const data = {
    labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
    datasets: [
      {
        label: "Usage",
        data: [1200, 800, 4500, 6800, 5200, 3100],
        backgroundColor: "rgba(67, 97, 238, 0.8)",
        borderColor: "#4361ee",
        borderWidth: 1,
      },
    ],
  };

  const config = {
    type: "bar",
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            drawBorder: false,
          },
        },
        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  };

  new Chart(ctx, config);
}

function initDeviceChart() {
  const ctx = document.getElementById("deviceChart");
  if (!ctx) return;

  // Sample data for device distribution
  const data = {
    labels: ["Mobile", "Desktop", "Tablet", "Smart TV", "Others"],
    datasets: [
      {
        data: [65, 25, 7, 2, 1],
        backgroundColor: [
          "#10b981",
          "#3b82f6",
          "#f59e0b",
          "#8b5cf6",
          "#6b7280",
        ],
      },
    ],
  };

  const config = {
    type: "pie",
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "right",
        },
      },
    },
  };

  new Chart(ctx, config);
}

function startChartUpdates() {
  // Update charts with new data every 30 seconds
  setInterval(updateChartData, 30000);
}

function updateChartData() {
  // This function would fetch new data from API in real implementation
  // For demo, we'll just add small random variations

  const charts = Chart.instances;
  charts.forEach((chart) => {
    if (chart.config.type === "line") {
      // Update line chart
      const dataset = chart.data.datasets[0];
      const lastValue = dataset.data[dataset.data.length - 1];
      const variation = Math.floor(Math.random() * 200) - 100;
      const newValue = Math.max(10000, lastValue + variation);
      dataset.data.push(newValue);

      // Remove first data point if too many
      if (dataset.data.length > 12) {
        dataset.data.shift();
        chart.data.labels.shift();
      }

      // Add new label
      const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const nextMonth = months[chart.data.labels.length % 12];
      chart.data.labels.push(nextMonth);

      chart.update("none");
    } else if (chart.config.type === "bar") {
      // Update bar chart
      const dataset = chart.data.datasets[0];
      dataset.data = dataset.data.map((value) => {
        const variation = Math.floor(Math.random() * 100) - 50;
        return Math.max(500, value + variation);
      });
      chart.update("none");
    }
  });
}

// Export function for dashboard.js to call
window.initCharts = initCharts;

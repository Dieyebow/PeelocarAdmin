<template>
  <div class="kpi-dashboard">
    <div class="kpi-overview">
      <v-card v-for="kpi in kpis" :key="kpi.id" class="kpi-card" outlined>
        <div class="kpi-icon">
          <v-icon>{{ kpi.icon }}</v-icon>
        </div>
        <div class="kpi-content">
          <h4>{{ kpi.label }}</h4>
          <p>{{ kpi.value }}</p>
        </div>
      </v-card>
    </div>
    <div class="charts">
      <v-card class="chart-card">
        <h4>Daily Active Users</h4>
        <div v-if="showchart">
          <apexchart
            type="line"
            :options="chartOptions"
            :series="chartData"
            height="350"
          />
        </div>
      </v-card>
    </div>
    <div class="charts">
      <v-card class="chart-card">
      <h4>User Metrics Overview</h4>
      <div v-if="!loadingNew && showchart">
        <apexchart
          type="line"
          :options="combinedChartOptions"
          :series="combinedChartSeries"
          height="450"
        />
      </div>
      <div v-else>Loading...</div>
    </v-card>
    </div>

    <div class="charts">
      <v-card class="chart-card">
        <div>
          <h1>Daily New Users</h1>
          <div v-if="loadingNew">Loading...</div>
          <div v-else>
            <apexchart
              type="bar"
              :options="chartConfig"
              :series="series"
              height="400"
            ></apexchart>
          </div>
        </div>
      </v-card>
    </div>

    <div class="user-dashboard">
      <div class="user-list-container">
        <v-card class="user-list-card">
          <h4>Liste des Utilisateurs</h4>
          <v-data-table
            :headers="userHeaders"
            :items="users"
            class="elevation-1"
            :server-items-length="totalUsers"
            :loading="loadingUsers"
            :options.sync="options"
            @update:options="onOptionsChange"
          >
            <template v-slot:item.fullname="{ item }">
              <div class="user-info">
                <v-avatar class="user-avatar" size="40" color="primary">
                  <span>{{ item.fullname.charAt(0).toUpperCase() }}</span>
                </v-avatar>
                <span class="user-name">{{ item.fullname }}</span>
              </div>
            </template>
            <template v-slot:item.tel="{ item }">
              <span>{{ item.tel }}</span>
            </template>
            <template v-slot:item.name_autoecole="{ item }">
              <span>{{ item.name_autoecole }}</span>
            </template>
            <template v-slot:item.created_at="{ item }">
              <v-chip
                :color="'green'"
                class="label label-soft-green rounded-pill"
                v-if="!showFormQuiz"
                @click="fetchUserMessages(item.tel)"
              >
                Stats
              </v-chip>
            </template>
          </v-data-table>
        </v-card>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import VueApexCharts from "vue3-apexcharts";
// Register Chart.js components

export default {
  name: "KpiDashboard",
  components: {
    apexchart: VueApexCharts,
  },
  data() {
    return {


      combinedChartOptions: {
    chart: {
      type: 'line',
      height: 450,
      toolbar: {
        show: true,
        tools: {
          download: true,
          selection: true,
          zoom: true,
          zoomin: true,
          zoomout: true,
          pan: true,
          reset: true
        }
      },
      zoom: {
        enabled: true,
        type: 'x',
        autoScaleYaxis: true
      }
    },
    stroke: {
      width: [3, 3],
      curve: 'smooth',
      dashArray: [0, 0]
    },
    colors: ['#4CAF50', '#2196F3'],
    dataLabels: {
      enabled: false
    },
    markers: {
      size: 4,
      hover: {
        sizeOffset: 2
      }
    },
    xaxis: {
      type: 'datetime',
      labels: {
        rotate: -45,
        rotateAlways: true,
        format: 'dd MMM'
      }
    },
    yaxis: [
      {
        title: {
          text: 'New Users',
          style: {
            color: '#4CAF50'
          }
        },
        labels: {
          style: {
            colors: '#4CAF50'
          }
        }
      },
      {
        opposite: true,
        title: {
          text: 'Active Users',
          style: {
            color: '#2196F3'
          }
        },
        labels: {
          style: {
            colors: '#2196F3'
          }
        }
      }
    ],
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: function(value, { seriesIndex }) {
          return `${value} ${seriesIndex === 0 ? 'new' : 'active'} users`;
        }
      },
      x: {
        format: 'dd MMM yyyy'
      }
    },
    legend: {
      position: 'top',
      horizontalAlign: 'left'
    },
    grid: {
      borderColor: '#f1f1f1'
    }
  },
  combinedChartSeries: [
    {
      name: 'New Users',
      type: 'column',
      data: []
    },
    {
      name: 'Active Users',
      type: 'line',
      data: []
    }
  ],


      loadingNew: true,
      kpis: [
        {
          id: 1,
          label: "Total Bot Utilisateur",
          value: 0,
          icon: "mdi-person",
        },
        {
          id: 2,
          label: "Total Élèves",
          value: 0,
          icon: "mdi-account-multiple",
        },
        { id: 3, label: "Élèves sans permis", value: 0, icon: "mdi-car" },
      ],
      showchart: false,
      chartOptions: {
        chart: {
          height: 350,
          type: "line",
          toolbar: {
            show: true,
          },
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: "50%",
            endingShape: "rounded",
          },
        },
        dataLabels: {
          enabled: false,
        },
        stroke: {
          show: true,
          width: 2,
          curve: "smooth",
          colors: ["#00E396"],
        },
        xaxis: {
          type: "datetime",
          categories: [],
        },
        yaxis: {
          title: {
            text: "Active Users",
          },
        },
        fill: {
          opacity: 1,
          colors: ["#00E396"],
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return val + " users";
            },
          },
        },
      },
      chartData: [
        {
          name: "Active Users",
          data: [],
        },
      ],

      series: [
        {
          name: "Daily New Users",
          data: [], // Counts will go here
        },
      ],

      chartConfig: {
        chart: {
          type: "line",
          height: 400,
          zoom: {
            enabled: true, // Enable zoom
            type: "x", // Allow x-axis zoom
            autoScaleYaxis: true, // Auto-adjust y-axis during zoom
          },
          pan: {
            enabled: true, // Enable pan (scroll)
            type: "x", // Allow horizontal panning
          },
          toolbar: {
            show: true, // Show toolbar with zoom/pan/reset buttons
            tools: {
              zoom: true,
              zoomin: true,
              zoomout: true,
              pan: true,
              reset: true,
            },
          },
        },
        xaxis: {
          type: "datetime", // Treat x-axis as dates (required for zoom/pan)
          categories: [], // Dates will go here
          title: {
            text: "Date",
          },
        },
        yaxis: {
          title: {
            text: "Number of Users",
          },
          min: 0,
        },
        stroke: {
          curve: "straight",
          width: 2,
        },
        colors: ["#4CAF50"],
        markers: {
          size: 5,
        },
        tooltip: {
          enabled: true,
          x: {
            format: "dd MMM yyyy", // Format tooltip date
          },
        },
      },

      users: [],
      activeUsersData:[],
      newUsersData:[],
      totalUsers: 0,
      loadingUsers: false,
      dialog: false,
      userHeaders: [
        { text: "Nom Complet", value: "fullname" },
        { text: "Téléphone", value: "tel" },
        { text: "Nom de l'auto-école", value: "name_autoecole" },
        {
          text: "Date de création",
          value: "created_at",
          sortable: true,
          align: "start",
        },
        { text: "Actions", value: "actions", sortable: false },
      ],
      options: {
        page: 1,
        itemsPerPage: 100,
      },
    };
  },
  async created() {
    try {
      // Fetch data from the API
      const response = await axios.get(
        "https://apitest.mojay.pro/dailynewuser"
      );
      console.log("response Data ==>", response.data);
      const dailyUsers = response.data;
      console.log("dailyUser  done zer ===>", dailyUsers);

      // Prepare data for the chart
      this.chartConfig.xaxis.categories = dailyUsers.map((item) => item.date);
      this.series[0].data = dailyUsers.map((item) => item.count);

      this.newUsersData = dailyUsers.map(item => ({
      x: new Date(item.date).getTime(),
      y: item.count
    }));

      
    } catch (error) {
      console.error("Error fetching daily new users:", error);
    } finally {
      this.loadingNew = false; // Stop loading
      console.log("on est bien dans end log loadinNew ===", this.loadingNew);
      this.fetchKpis();
      this.fetchUsers();
    }
  },
  methods: {
    async fetchUserMessages(tel) {
      console.log(
        "fetchUserMessages ==>",
        tel,
        `https://autoecole.mojay.pro/get/exchange/${tel}/659816a89f5a6dc6bc104da5`
      );

      this.dialog = true;
      try {
        const response = await axios.get(
          `https://autoecole.mojay.pro/get/exchange/${tel}/659816a89f5a6dc6bc104da5`
        );
        const data = response.data;
        console.log("data fetching ===>", data);
        // Update chart data with fetched values
        // this.chartPopupOptions.xaxis.categories = this.userMessages.map(item => item.date);
        // this.chartPopupData[0].data = this.userMessages.map(item => item.messageCount);
      } catch (error) {
        console.error("Failed to fetch user messages:", error);
      }
    },
    onOptionsChange(newOptions) {
      console.log("onOptionsChange ==> ", newOptions);

      if (newOptions.itemsPerPage !== this.options.itemsPerPage) {
        console.log("la condition est bien verifiee");

        this.options.itemsPerPage = newOptions.itemsPerPage;
        this.options.page = newOptions.page;
        this.fetchUsers();
      }
    },
    async fetchUserMessages(tel) {
      this.dialog = true;
      try {
        const response = await axios.get(
          `https://autoecole.mojay.pro/get/exchange/${tel}/659816a89f5a6dc6bc104da5`
        );
        const data = response.data;
        this.userMessages = data.eleveList;
      } catch (error) {
        console.error("Failed to fetch user messages:", error);
      }
    },
    async fetchKpis() {
      try {
        const response = await fetch(
          "https://autoecole.mojay.pro/get/list/kpis"
        );
        const data = await response.json();
        this.kpis[1].value = data.elevesautoecole;
        this.kpis[2].value = data.eleveswithnopermis;
        this.kpis[0].value = data.userBot;
        console.log("data APIS daily active user ==== ", JSON.stringify(data.dailyactiveuser) );


        // Update chart data with fetched values
        this.chartData[0].data = data.dailyactiveuser.map(
          (item) => item.activeUsers
        );

        this.activeUsersData = data.dailyactiveuser.map(item => ({
      x: new Date(item._id).getTime(),
      y: item.activeUsers
    }));


        this.combinedChartSeries = [
      {
        name: 'New Users',
        type: 'column',
        data: this.newUsersData
      },
      {
        name: 'Active Users',
        type: 'column',
        data: this.activeUsersData
      }
    ];
    


        this.chartOptions.xaxis.categories = data.dailyactiveuser.map(
          (item) => item._id
        );

        /* for (const item of data.dailyactiveuser) {
            this.chartOptions.xaxis.categories.push(item._id);
         }*/

        if (this.chartOptions.xaxis.categories.length) {
          this.showchart = true;
        }
      } catch (error) {
        console.error("Failed to fetch KPIs", error);
      }
    },
    async fetchUsers() {
      this.loadingUsers = true;
      try {
        const response = await axios.get(
          `https://autoecole.mojay.pro/get/list/user/pagination/limit?page=${this.options.page}&limit=${this.options.itemsPerPage}`
        );

        const { listUsers } = response.data;

        console.log("listUsers ===>", listUsers);

        const phoneNumbers = listUsers.map((user) => user.tel);

        console.log(
          "JSON.stringify(phoneNumbers)===",
          JSON.stringify(phoneNumbers)
        );

        this.users = listUsers;
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        this.loadingUsers = false;
      }
    },
  },
};
</script>

<style scoped>
.kpi-dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 10px;
}

.kpi-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.kpi-card {
  padding: 20px;
  display: flex;
  align-items: center;
  background-color: #ffffff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  transition: transform 0.2s ease-in-out;
}

.kpi-card:hover {
  transform: translateY(-5px);
}

.kpi-icon {
  margin-right: 15px;
  font-size: 36px;
  color: #007bff;
}

.kpi-content h4 {
  margin: 0;
  font-size: 18px;
  color: #343a40;
}

.kpi-content p {
  margin: 5px 0 0;
  font-size: 24px;
  font-weight: bold;
  color: #495057;
}

.charts {
  display: grid;
  gap: 20px;
}

.chart-card {
  padding: 20px;
  background-color: #ffffff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.chart-card h4 {
  margin-bottom: 20px;
  font-size: 18px;
  color: #343a40;
}

.apexcharts-bar-series .apexcharts-series {
  transition: all 0.3s ease;
}

.apexcharts-bar-series .apexcharts-series:hover {
  opacity: 0.8;
}

.user-dashboard {
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 10px;
}

.user-list-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.user-list-card {
  padding: 20px;
  background-color: #ffffff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  font-weight: bold;
  color: #ffffff;
}

.user-name {
  font-size: 16px;
  font-weight: 500;
  color: #343a40;
}
</style>

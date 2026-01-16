export class Dashboard {
  /**
   * Мок функция для получения данных дашборда
   * @returns {Object} Данные дашборда
   */
  static getDashboardData() {
    return {
      success: true,
      message: "Dashboard data retrieved successfully",
      data: {
        totalProjects: 42,
        activeProjects: 15,
        completedProjects: 27,
        revenue: {
          total: 125000,
          currency: "EUR",
        },
        recentActivity: [
          {
            id: 1,
            project: "Rénovation toiture - Châteaudun",
            status: "En cours",
            date: "2025-01-15",
          },
          {
            id: 2,
            project: "Traitement façade - Orléans",
            status: "Terminé",
            date: "2025-01-14",
          },
          {
            id: 3,
            project: "Isolation - Tours",
            status: "En attente",
            date: "2025-01-13",
          },
        ],
        statistics: {
          clients: 156,
          satisfactionRate: 4.8,
          averageProjectDuration: "12 jours",
        },
      },
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Получить данные дашборда (для использования в роуте)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  static async getDashboard(req, res) {
    try {
      const dashboardData = Dashboard.getDashboardData();
      res.status(200).json(dashboardData);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Error retrieving dashboard data",
        error: error.message,
      });
    }
  }
}

import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getExpenses } from '../utils/storage';

export default function AnalyticsScreen() {
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState({
    total: 0,
    count: 0,
    average: 0,
    today: 0,
    thisWeek: 0,
    thisMonth: 0,
  });

  const calculateAnalytics = (expensesList) => {
    if (expensesList.length === 0) {
      return {
        total: 0,
        count: 0,
        average: 0,
        today: 0,
        thisWeek: 0,
        thisMonth: 0,
      };
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const total = expensesList.reduce(
      (sum, expense) => sum + parseFloat(expense.amount),
      0
    );

    const todayExpenses = expensesList.filter(
      (expense) => new Date(expense.date) >= today
    );
    const weekExpenses = expensesList.filter(
      (expense) => new Date(expense.date) >= weekAgo
    );
    const monthExpenses = expensesList.filter(
      (expense) => new Date(expense.date) >= monthStart
    );

    return {
      total: total,
      count: expensesList.length,
      average: total / expensesList.length,
      today: todayExpenses.reduce(
        (sum, expense) => sum + parseFloat(expense.amount),
        0
      ),
      thisWeek: weekExpenses.reduce(
        (sum, expense) => sum + parseFloat(expense.amount),
        0
      ),
      thisMonth: monthExpenses.reduce(
        (sum, expense) => sum + parseFloat(expense.amount),
        0
      ),
    };
  };

  const loadExpenses = async () => {
    const loadedExpenses = await getExpenses();
    setExpenses(loadedExpenses);
    setAnalytics(calculateAnalytics(loadedExpenses));
  };

  useFocusEffect(
    useCallback(() => {
      loadExpenses();
    }, [])
  );

  const StatCard = ({ title, value, color = '#007AFF' }) => (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={[styles.statValue, { color }]}>${value.toFixed(2)}</Text>
    </View>
  );

  const InfoCard = ({ title, value }) => (
    <View style={styles.infoCard}>
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analytics</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumen General</Text>
        <StatCard title="Total Gastado" value={analytics.total} color="#007AFF" />
        <StatCard
          title="Promedio por Gasto"
          value={analytics.average}
          color="#34C759"
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Por Período</Text>
        <StatCard title="Hoy" value={analytics.today} color="#FF9500" />
        <StatCard
          title="Esta Semana"
          value={analytics.thisWeek}
          color="#5856D6"
        />
        <StatCard title="Este Mes" value={analytics.thisMonth} color="#FF2D55" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.infoRow}>
          <InfoCard title="Total de Gastos" value={analytics.count} />
          <InfoCard
            title="Primer Gasto"
            value={
              expenses.length > 0
                ? new Date(
                    expenses[expenses.length - 1].date
                  ).toLocaleDateString()
                : 'N/A'
            }
          />
        </View>
      </View>

      {expenses.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No hay datos para mostrar</Text>
          <Text style={styles.emptySubText}>
            Agrega algunos gastos para ver tus estadísticas
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@expenses';

export const saveExpense = async (expense) => {
  try {
    const existingExpenses = await getExpenses();
    const newExpense = {
      id: Date.now().toString(),
      ...expense,
      date: new Date().toISOString(),
    };
    const updatedExpenses = [...existingExpenses, newExpense];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedExpenses));
    return newExpense;
  } catch (error) {
    console.error('Error saving expense:', error);
    throw error;
  }
};

export const getExpenses = async () => {
  try {
    const expenses = await AsyncStorage.getItem(STORAGE_KEY);
    return expenses ? JSON.parse(expenses) : [];
  } catch (error) {
    console.error('Error getting expenses:', error);
    return [];
  }
};

export const deleteExpense = async (id) => {
  try {
    const existingExpenses = await getExpenses();
    const updatedExpenses = existingExpenses.filter((expense) => expense.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedExpenses));
  } catch (error) {
    console.error('Error deleting expense:', error);
    throw error;
  }
};

import * as BackgroundFetch from 'expo-background-fetch';
import * as TaskManager from 'expo-task-manager';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TASK_NAME = 'quote-task';

TaskManager.defineTask(TASK_NAME, async () => {
  try {
    const response = await fetch(
      'https://api.quotable.io/random'
    );

    const data = await response.json();

    await AsyncStorage.setItem(
      'lastQuote',
      JSON.stringify(data)
    );

    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch {
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

export async function registerTask() {
    console.log('Registering background task...');
    
    await BackgroundFetch.registerTaskAsync(TASK_NAME, {
    minimumInterval: 15 * 60,
  });
}
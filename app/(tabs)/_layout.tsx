import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { initDB } from '../config/db';

import { useColorScheme } from '@/hooks/use-color-scheme';


export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    initDB();
  }, []);
  return (

    <Stack />
  );
}

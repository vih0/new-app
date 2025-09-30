import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { Tarefas } from '~/@types';

export function TasksList({ tarefas }: Tarefas) {
  const isEmptyArray = tarefas.length;
  console.log(isEmptyArray);

  return (
    <View className="w-full px-4 gap-4">
      {tarefas.map((tarefa) => (
        <View className="flex flex-row w-4/5 px-5 justify-start gap-4 items-center" key={tarefa.id}>
          <View 
            className="w-2 h-full" 
            style={{ backgroundColor: tarefa.prioridade.cor }} 
          />
          <View className="flex w-full">
            <Text className="font-bold text-xl">{tarefa.titulo}</Text>
            <Text className="text-slate-400">{tarefa.descricao}</Text>
          </View>
          <Pressable className="p-3">
            {({ pressed }) => (
              <Ionicons
                name="checkmark-circle-outline"
                size={32}
                color={tarefa.concluido ? 'green' : 'black'}
                style={{ opacity: pressed ? 0.6 : 1 }}
              />
            )}
          </Pressable>
        </View>
      ))}
    </View>
  );
}
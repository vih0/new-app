import React from 'react';
import { Controller, FieldValues, useForm } from 'react-hook-form';
import { Pressable, Text, TextInput, View } from 'react-native';


import { SelectOptions } from './select';
import { z } from 'zod';
import { Input } from './input';
import { Methods } from '~/function/methods';

const taskSchema = z.object({
  titulo: z.string( { message: "Titulo precisa ser um pouco mais longo" }),
  descricao: z.string({ message: 'descrição é obrigatória' }),
  prioridade: z.number().int().lte(3),
});
type TaskSchema = z.infer<typeof taskSchema>


const priorityOptions = [
  { label: 'Baixa', value: 1 },
  { label: 'Média', value: 2 },
  { label: 'Alta', value: 3 },
];

export function TaskForm() {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TaskSchema, FieldValues>({
    defaultValues: {
      titulo: '',
      descricao: '',
      prioridade: 1,
    },
  });

  const onSubmit = (data: TaskSchema) => {
    const handlePost = async () =>
      await Methods.post({
        url: 'https://task-manager-vhgv.onrender.com/tarefa/criar',
        body: [
          {
            descricao: data.descricao,
            prioridade: data.prioridade,
            titulo: data.titulo,
          },
        ],
      });
    handlePost();
  };

  const handlePriorityChange = (value: number) => {
    setValue('prioridade', value);
  };

  return (
    <View className="w-full flex gap-2 px-8">
      <Text className="text-xl font-bold text-zinc-100">Titulo</Text>
      <View className="w-full h-16 rounded px-2">
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              placeholder='Digite o titulo da sua tarefa'
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          )}
          name="titulo"
        />
      </View>
      {errors.titulo?.message && <Text className="text-xl text-red-700 font-bold">{errors.titulo.message}</Text>}
      
      <Text className="text-xl font-bold text-zinc-100">Descrição</Text>
      <View className="w-full h-16 rounded px-2">
        <Controller
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              placeholder='Digite a descrição da sua tarefa'
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          )}
          name="descricao"
        />
      </View>
      {errors.descricao?.message && <Text className="text-xl text-red-700 font-bold">{errors.descricao.message}</Text>}
      
      <Text className="text-xl font-bold text-zinc-100">Prioridade</Text>
      <SelectOptions 
        options={priorityOptions}
        placeholder="Selecione a prioridade"
        onChangeOption={handlePriorityChange}
      />
      
      <Pressable className="bg-violet-800 active:bg-violet-900 h-14 flex items-center justify-center my-4 rounded" onPress={handleSubmit(onSubmit)}>
        <Text className="text-current text-xl font-semibold">Salvar</Text>
      </Pressable>
    </View>
    )
}
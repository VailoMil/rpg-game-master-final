import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import StoryCard from '../../../src/components/StoryCard';

describe('Компонент StoryCard', () => {
  const mockStory = {
    id: '1',
    title: 'Тестовая история',
    description: 'Описание истории для тестирования',
    updatedAt: '2024-01-15T10:30:00.000Z',
  };

  const mockOnPress = jest.fn();
  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('отображает заголовок истории', () => {
    const { getByText } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(getByText('Тестовая история')).toBeTruthy();
  });

  test('отображает описание истории', () => {
    const { getByText } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(getByText('Описание истории для тестирования')).toBeTruthy();
  });

  test('вызывает onPress при нажатии на карточку', () => {
    const { getByText } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    fireEvent.press(getByText('Тестовая история'));
    expect(mockOnPress).toHaveBeenCalledWith(mockStory);
  });

  test('вызывает onEdit при нажатии на кнопку редактирования', () => {
    const { UNSAFE_root } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    const editButton = UNSAFE_root.findByProps({ name: 'pencil-outline' });
    fireEvent.press(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(mockStory);
  });

  test('вызывает onDelete при нажатии на кнопку удаления', () => {
    const { UNSAFE_root } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    const deleteButton = UNSAFE_root.findByProps({ name: 'trash-outline' });
    fireEvent.press(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockStory);
  });

  test('отображает дату в правильном формате', () => {
    const { getByText } = render(
      <StoryCard
        story={mockStory}
        onPress={mockOnPress}
        onEdit={mockOnEdit}
        onDelete={mockOnDelete}
      />
    );
    
    expect(getByText(/2024/)).toBeTruthy();
  });
});

import { useState, useEffect, useCallback } from 'react';
import apiService from '../services/api';

export const useNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all notes
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching notes...');
      const data = await apiService.getAllNotes();
      console.log('Notes fetched successfully:', data);
      setNotes(data);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create a new note
  const createNote = async (noteData) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Creating note:', noteData);
      const newNote = await apiService.createNote(noteData);
      console.log('Note created successfully:', newNote);
      setNotes(prev => [newNote, ...prev]);
      return newNote;
    } catch (err) {
      console.error('Failed to create note:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update a note
  const updateNote = async (id, noteData) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Updating note:', id, noteData);
      const updatedNote = await apiService.updateNote(id, noteData);
      console.log('Note updated successfully:', updatedNote);
      setNotes(prev => prev.map(note => 
        note._id === id ? updatedNote : note
      ));
      return updatedNote;
    } catch (err) {
      console.error('Failed to update note:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete a note
  const deleteNote = async (id) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Deleting note:', id);
      await apiService.deleteNote(id);
      console.log('Note deleted successfully');
      setNotes(prev => prev.filter(note => note._id !== id));
    } catch (err) {
      console.error('Failed to delete note:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Get a single note by ID
  const getNoteById = async (id) => {
    try {
      return await apiService.getNoteById(id);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Clear error
  const clearError = () => {
    setError(null);
  };

  // Initial fetch - only fetch once when component mounts
  useEffect(() => {
    // Only fetch if we don't have notes and we're not already loading
    if (notes.length === 0 && !loading) {
      console.log('Initial notes fetch from useNotes hook')
      fetchNotes();
    }
  }, []) // Remove fetchNotes from dependency to prevent infinite loops

  return {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    getNoteById,
    clearError,
  };
};

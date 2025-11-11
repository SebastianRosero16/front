import React, { useState, useEffect } from 'react';
import { farmerService } from '@/services';
import type { Crop } from '@/models';
import { Button, Card, Table, Modal, Input, Select, Badge } from '@/components';
import './CropsPage.css';

export const CropsPage: React.FC = () => {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    plantingDate: '',
    harvestDate: '',
    area: '',
    location: '',
    status: 'PLANTED' as const
  });

  useEffect(() => {
    loadCrops();
  }, []);

  const loadCrops = async () => {
    try {
      setLoading(true);
      const data = await farmerService.getAllCrops();
      setCrops(data);
    } catch (error) {
      console.error('Error loading crops:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        area: parseFloat(formData.area)
      };

      if (editingCrop) {
        await farmerService.updateCrop(editingCrop.id, payload);
      } else {
        await farmerService.createCrop(payload);
      }

      setIsModalOpen(false);
      resetForm();
      loadCrops();
    } catch (error) {
      console.error('Error saving crop:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this crop?')) return;
    
    try {
      await farmerService.deleteCrop(id);
      loadCrops();
    } catch (error) {
      console.error('Error deleting crop:', error);
    }
  };

  const handleEdit = (crop: Crop) => {
    setEditingCrop(crop);
    setFormData({
      name: crop.name,
      description: crop.description || '',
      plantingDate: crop.plantingDate,
      harvestDate: crop.harvestDate || '',
      area: crop.area.toString(),
      location: crop.location || '',
      status: crop.status as any
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingCrop(null);
    setFormData({
      name: '',
      description: '',
      plantingDate: '',
      harvestDate: '',
      area: '',
      location: '',
      status: 'PLANTED'
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
      PLANTED: 'info',
      GROWING: 'warning',
      HARVESTED: 'success',
      FAILED: 'default'
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  const columns = [
    { header: 'Name', accessor: 'name' as keyof Crop },
    { header: 'Area (ha)', accessor: 'area' as keyof Crop },
    { header: 'Location', accessor: 'location' as keyof Crop },
    { header: 'Planting Date', accessor: 'plantingDate' as keyof Crop },
    { 
      header: 'Status', 
      accessor: ((crop: Crop) => getStatusBadge(crop.status)) as any
    },
    { 
      header: 'Actions', 
      accessor: ((crop: Crop) => (
        <div className="table-actions">
          <Button variant="secondary" onClick={() => handleEdit(crop)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => handleDelete(crop.id)}>
            Delete
          </Button>
        </div>
      )) as any
    }
  ];

  return (
    <div className="crops-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">My Crops</h1>
            <p className="page-subtitle">Manage your agricultural crops</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            Add New Crop
          </Button>
        </div>

        <Card>
          <Table
            data={crops}
            columns={columns}
            loading={loading}
            emptyMessage="No crops found. Add your first crop to get started."
          />
        </Card>

        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingCrop ? 'Edit Crop' : 'Add New Crop'}
        >
          <form onSubmit={handleSubmit}>
            <Input
              label="Crop Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />

            <div className="form-row">
              <Input
                label="Area (hectares)"
                type="number"
                step="0.01"
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                required
              />

              <Input
                label="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            <div className="form-row">
              <Input
                label="Planting Date"
                type="date"
                value={formData.plantingDate}
                onChange={(e) => setFormData({ ...formData, plantingDate: e.target.value })}
                required
              />

              <Input
                label="Harvest Date"
                type="date"
                value={formData.harvestDate}
                onChange={(e) => setFormData({ ...formData, harvestDate: e.target.value })}
              />
            </div>

            <Select
              label="Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as typeof formData.status })}
              options={[
                { value: 'PLANTED', label: 'Planted' },
                { value: 'GROWING', label: 'Growing' },
                { value: 'HARVESTED', label: 'Harvested' },
                { value: 'FAILED', label: 'Failed' }
              ]}
            />

            <div className="modal-actions">
              <Button type="button" variant="secondary" onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button type="submit">
                {editingCrop ? 'Update Crop' : 'Create Crop'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};

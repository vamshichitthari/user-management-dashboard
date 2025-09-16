import React, { useState } from 'react';
import { useUsers } from '@/context/UserContext';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save, UserPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { CreateUserData, User } from '@/types/user';

export function CreateUser() {
  const { addUser } = useUsers();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState<CreateUserData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: {
      street: '',
      city: '',
      zipcode: '',
      geo: {
        lat: '',
        lng: '',
      },
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.address.street.trim()) newErrors.street = 'Street is required';
    if (!formData.address.city.trim()) newErrors.city = 'City is required';
    if (!formData.address.zipcode.trim()) newErrors.zipcode = 'Zip code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors and try again.",
        variant: "destructive",
      });
      return;
    }

    const newUser: User = {
      ...formData,
      id: Date.now().toString(),
    };

    addUser(newUser);
    toast({
      title: "User created successfully!",
      description: `${newUser.name} has been added to the system.`,
    });
    navigate('/');
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: string,
    nested?: string
  ) => {
    const value = e.target.value;
    
    if (field === 'address' && nested) {
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [nested]: value,
        },
      }));
      
      if (errors[nested]) {
        setErrors(prev => ({
          ...prev,
          [nested]: '',
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
      
      if (errors[field]) {
        setErrors(prev => ({
          ...prev,
          [field]: '',
        }));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card border-b shadow-card">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <UserPlus className="h-6 w-6 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Create New User</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange(e, 'name')}
                      className={errors.name ? 'border-destructive' : ''}
                      placeholder="Enter full name"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange(e, 'email')}
                      className={errors.email ? 'border-destructive' : ''}
                      placeholder="Enter email address"
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange(e, 'phone')}
                      className={errors.phone ? 'border-destructive' : ''}
                      placeholder="Enter phone number"
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="company">Company *</Label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange(e, 'company')}
                      className={errors.company ? 'border-destructive' : ''}
                      placeholder="Enter company name"
                    />
                    {errors.company && (
                      <p className="text-sm text-destructive mt-1">{errors.company}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Address Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="street">Street Address *</Label>
                  <Input
                    id="street"
                    type="text"
                    value={formData.address.street}
                    onChange={(e) => handleInputChange(e, 'address', 'street')}
                    className={errors.street ? 'border-destructive' : ''}
                    placeholder="Enter street address"
                  />
                  {errors.street && (
                    <p className="text-sm text-destructive mt-1">{errors.street}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      type="text"
                      value={formData.address.city}
                      onChange={(e) => handleInputChange(e, 'address', 'city')}
                      className={errors.city ? 'border-destructive' : ''}
                      placeholder="Enter city"
                    />
                    {errors.city && (
                      <p className="text-sm text-destructive mt-1">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="zipcode">Zip Code *</Label>
                    <Input
                      id="zipcode"
                      type="text"
                      value={formData.address.zipcode}
                      onChange={(e) => handleInputChange(e, 'address', 'zipcode')}
                      className={errors.zipcode ? 'border-destructive' : ''}
                      placeholder="Enter zip code"
                    />
                    {errors.zipcode && (
                      <p className="text-sm text-destructive mt-1">{errors.zipcode}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lat">Latitude (optional)</Label>
                    <Input
                      id="lat"
                      name="lat"
                      type="text"
                      value={formData.address.geo.lat}
                      onChange={(e) => {
                        setFormData(prev => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            geo: {
                              ...prev.address.geo,
                              lat: e.target.value
                            }
                          }
                        }));
                      }}
                      placeholder="Enter latitude"
                    />
                  </div>

                  <div>
                    <Label htmlFor="lng">Longitude (optional)</Label>
                    <Input
                      id="lng"
                      name="lng"
                      type="text"
                      value={formData.address.geo.lng}
                      onChange={(e) => {
                        setFormData(prev => ({
                          ...prev,
                          address: {
                            ...prev.address,
                            geo: {
                              ...prev.address.geo,
                              lng: e.target.value
                            }
                          }
                        }));
                      }}
                      placeholder="Enter longitude"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4 justify-end">
              <Link to="/">
                <Button variant="outline">Cancel</Button>
              </Link>
              <Button type="submit" className="bg-gradient-primary hover:bg-primary-hover">
                <Save className="h-4 w-4 mr-2" />
                Create User
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
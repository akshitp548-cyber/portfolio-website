"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  FolderOpen,
  LogOut,
  Mail,
  Plus,
  Trash2,
  Edit2,
  X,
  Save,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Project } from "@/lib/data"

interface AdminDashboardProps {
  username: string
}

interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

export function AdminDashboard({ username }: AdminDashboardProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<"projects" | "messages">("projects")
  const [projects, setProjects] = useState<Project[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: "",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [projectsRes, messagesRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/contact"),
      ])

      if (projectsRes.ok) {
        const data = await projectsRes.json()
        setProjects(data)
      }

      if (messagesRes.ok) {
        const data = await messagesRes.json()
        setMessages(data)
      }
    } catch (error) {
      console.error("Failed to fetch data:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/admin/login")
    router.refresh()
  }

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProject,
          technologies: newProject.technologies
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      })

      if (response.ok) {
        toast({ title: "Project added successfully" })
        setNewProject({
          title: "",
          description: "",
          image: "",
          technologies: "",
          githubUrl: "",
          liveUrl: "",
        })
        setShowAddForm(false)
        fetchData()
      }
    } catch {
      toast({
        title: "Failed to add project",
        variant: "destructive",
      })
    }
  }

  const handleUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProject) return

    try {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingProject),
      })

      if (response.ok) {
        toast({ title: "Project updated successfully" })
        setEditingProject(null)
        fetchData()
      }
    } catch {
      toast({
        title: "Failed to update project",
        variant: "destructive",
      })
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return

    try {
      const response = await fetch(`/api/projects?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({ title: "Project deleted successfully" })
        fetchData()
      }
    } catch {
      toast({
        title: "Failed to delete project",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome, {username}</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <Button
            variant={activeTab === "projects" ? "default" : "outline"}
            onClick={() => setActiveTab("projects")}
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            Projects ({projects.length})
          </Button>
          <Button
            variant={activeTab === "messages" ? "default" : "outline"}
            onClick={() => setActiveTab("messages")}
          >
            <Mail className="h-4 w-4 mr-2" />
            Messages ({messages.length})
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
            <p className="text-muted-foreground mt-4">Loading...</p>
          </div>
        ) : (
          <>
            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold">Manage Projects</h2>
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </div>

                {/* Add Project Form */}
                {showAddForm && (
                  <div className="glass rounded-xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Add New Project</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowAddForm(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <form onSubmit={handleAddProject} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Project Title"
                          value={newProject.title}
                          onChange={(e) =>
                            setNewProject({ ...newProject, title: e.target.value })
                          }
                          required
                        />
                        <Input
                          placeholder="Image URL"
                          value={newProject.image}
                          onChange={(e) =>
                            setNewProject({ ...newProject, image: e.target.value })
                          }
                        />
                      </div>
                      <Textarea
                        placeholder="Description"
                        value={newProject.description}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            description: e.target.value,
                          })
                        }
                        required
                      />
                      <Input
                        placeholder="Technologies (comma separated)"
                        value={newProject.technologies}
                        onChange={(e) =>
                          setNewProject({
                            ...newProject,
                            technologies: e.target.value,
                          })
                        }
                      />
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="GitHub URL"
                          value={newProject.githubUrl}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              githubUrl: e.target.value,
                            })
                          }
                        />
                        <Input
                          placeholder="Live Demo URL"
                          value={newProject.liveUrl}
                          onChange={(e) =>
                            setNewProject({
                              ...newProject,
                              liveUrl: e.target.value,
                            })
                          }
                        />
                      </div>
                      <Button type="submit">Add Project</Button>
                    </form>
                  </div>
                )}

                {/* Edit Project Form */}
                {editingProject && (
                  <div className="glass rounded-xl p-6 mb-8">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-semibold">Edit Project</h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingProject(null)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <form onSubmit={handleUpdateProject} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Project Title"
                          value={editingProject.title}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              title: e.target.value,
                            })
                          }
                          required
                        />
                        <Input
                          placeholder="Image URL"
                          value={editingProject.image}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              image: e.target.value,
                            })
                          }
                        />
                      </div>
                      <Textarea
                        placeholder="Description"
                        value={editingProject.description}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            description: e.target.value,
                          })
                        }
                        required
                      />
                      <Input
                        placeholder="Technologies (comma separated)"
                        value={editingProject.technologies.join(", ")}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            technologies: e.target.value
                              .split(",")
                              .map((t) => t.trim()),
                          })
                        }
                      />
                      <div className="grid md:grid-cols-2 gap-4">
                        <Input
                          placeholder="GitHub URL"
                          value={editingProject.githubUrl}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              githubUrl: e.target.value,
                            })
                          }
                        />
                        <Input
                          placeholder="Live Demo URL"
                          value={editingProject.liveUrl}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              liveUrl: e.target.value,
                            })
                          }
                        />
                      </div>
                      <Button type="submit">
                        <Save className="h-4 w-4 mr-2" />
                        Save Changes
                      </Button>
                    </form>
                  </div>
                )}

                {/* Projects List */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map((project) => (
                    <div key={project.id} className="glass rounded-xl p-6">
                      <h3 className="font-semibold mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingProject(project)}
                        >
                          <Edit2 className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          <Trash2 className="h-3 w-3 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === "messages" && (
              <div>
                <h2 className="text-2xl font-semibold mb-6">Contact Messages</h2>
                {messages.length === 0 ? (
                  <div className="text-center py-12 glass rounded-xl">
                    <Mail className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No messages yet</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div key={message.id} className="glass rounded-xl p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{message.name}</h3>
                            <a
                              href={`mailto:${message.email}`}
                              className="text-sm text-primary hover:underline"
                            >
                              {message.email}
                            </a>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(message.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-muted-foreground">{message.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

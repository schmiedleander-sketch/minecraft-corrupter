using System;
using System.Windows.Forms;
using System.IO;
using System.Threading.Tasks;

namespace MinecraftCorrupter;

public partial class Form1 : Form
{
    private string _selectedJarPath = "";
    private CorrupterLogic _logic = new CorrupterLogic();
    private bool _burstMode = false;

    public Form1()
    {
        InitializeComponent();
    }

    private void btnSelectJar_Click(object sender, EventArgs e)
    {
        using (OpenFileDialog openFileDialog = new OpenFileDialog())
        {
            openFileDialog.Filter = "JAR files (*.jar)|*.jar|All files (*.*)|*.*";
            if (openFileDialog.ShowDialog() == DialogResult.OK)
            {
                _selectedJarPath = openFileDialog.FileName;
                txtJarPath.Text = _selectedJarPath;
                lblStatus.Text = "JAR selected.";
            }
        }
    }

    private void trackIntensity_Scroll(object sender, EventArgs e)
    {
        lblIntensity.Text = $"Intensity: {trackIntensity.Value}%";
    }

    private void btnBurst_Click(object sender, EventArgs e)
    {
        _burstMode = !_burstMode;
        if (_burstMode)
        {
            btnBurst.BackColor = System.Drawing.Color.Red;
            btnBurst.Text = "BURST ON";
            lblStatus.Text = "Burst mode enabled!";
        }
        else
        {
            btnBurst.BackColor = System.Drawing.Color.LightCoral;
            btnBurst.Text = "BURST MODE";
            lblStatus.Text = "Burst mode disabled.";
        }
    }

    private async void btnExport_Click(object sender, EventArgs e)
    {
        if (string.IsNullOrEmpty(_selectedJarPath))
        {
            MessageBox.Show("Please select a JAR file first.", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return;
        }

        using (SaveFileDialog saveFileDialog = new SaveFileDialog())
        {
            saveFileDialog.Filter = "JAR files (*.jar)|*.jar";
            saveFileDialog.FileName = Path.GetFileNameWithoutExtension(_selectedJarPath) + "_corrupted.jar";

            if (saveFileDialog.ShowDialog() == DialogResult.OK)
            {
                string targetPath = saveFileDialog.FileName;
                btnExport.Enabled = false;
                lblStatus.Text = "Corrupting... please wait.";

                int intensity = trackIntensity.Value;
                bool isBurst = _burstMode;

                try
                {
                    await Task.Run(() =>
                    {
                        _logic.CorruptJar(_selectedJarPath, targetPath, intensity, isBurst, progress =>
                        {
                            this.Invoke(new Action(() => progressBar.Value = progress));
                        });
                    });

                    lblStatus.Text = "Export Complete!";
                    MessageBox.Show("Corruption complete! Remember to use a custom launcher.", "Success", MessageBoxButtons.OK, MessageBoxIcon.Information);
                }
                catch (Exception ex)
                {
                    lblStatus.Text = "Error occurred.";
                    MessageBox.Show($"An error occurred: {ex.Message}", "Error", MessageBoxButtons.OK, MessageBoxIcon.Error);
                }
                finally
                {
                    btnExport.Enabled = true;
                    progressBar.Value = 0;
                }
            }
        }
    }
}

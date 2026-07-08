namespace MinecraftCorrupter;

partial class Form1
{
    private System.ComponentModel.IContainer components = null;

    protected override void Dispose(bool disposing)
    {
        if (disposing && (components != null))
        {
            components.Dispose();
        }
        base.Dispose(disposing);
    }

    private void InitializeComponent()
    {
        this.btnSelectJar = new System.Windows.Forms.Button();
        this.txtJarPath = new System.Windows.Forms.TextBox();
        this.trackIntensity = new System.Windows.Forms.TrackBar();
        this.lblIntensity = new System.Windows.Forms.Label();
        this.btnBurst = new System.Windows.Forms.Button();
        this.btnExport = new System.Windows.Forms.Button();
        this.lblStatus = new System.Windows.Forms.Label();
        this.progressBar = new System.Windows.Forms.ProgressBar();
        ((System.ComponentModel.ISupportInitialize)(this.trackIntensity)).BeginInit();
        this.SuspendLayout();

        // btnSelectJar
        this.btnSelectJar.Location = new System.Drawing.Point(12, 12);
        this.btnSelectJar.Name = "btnSelectJar";
        this.btnSelectJar.Size = new System.Drawing.Size(100, 23);
        this.btnSelectJar.TabIndex = 0;
        this.btnSelectJar.Text = "Select JAR";
        this.btnSelectJar.UseVisualStyleBackColor = true;
        this.btnSelectJar.Click += new System.EventHandler(this.btnSelectJar_Click);

        // txtJarPath
        this.txtJarPath.Location = new System.Drawing.Point(118, 12);
        this.txtJarPath.Name = "txtJarPath";
        this.txtJarPath.ReadOnly = true;
        this.txtJarPath.Size = new System.Drawing.Size(354, 23);
        this.txtJarPath.TabIndex = 1;

        // trackIntensity
        this.trackIntensity.Location = new System.Drawing.Point(12, 70);
        this.trackIntensity.Maximum = 100;
        this.trackIntensity.Name = "trackIntensity";
        this.trackIntensity.Size = new System.Drawing.Size(460, 45);
        this.trackIntensity.TabIndex = 2;
        this.trackIntensity.Value = 10;
        this.trackIntensity.Scroll += new System.EventHandler(this.trackIntensity_Scroll);

        // lblIntensity
        this.lblIntensity.AutoSize = true;
        this.lblIntensity.Location = new System.Drawing.Point(12, 52);
        this.lblIntensity.Name = "lblIntensity";
        this.lblIntensity.Size = new System.Drawing.Size(84, 15);
        this.lblIntensity.TabIndex = 3;
        this.lblIntensity.Text = "Intensity: 10%";

        // btnBurst
        this.btnBurst.BackColor = System.Drawing.Color.LightCoral;
        this.btnBurst.Font = new System.Drawing.Font("Segoe UI", 9F, System.Drawing.FontStyle.Bold);
        this.btnBurst.Location = new System.Drawing.Point(12, 121);
        this.btnBurst.Name = "btnBurst";
        this.btnBurst.Size = new System.Drawing.Size(100, 40);
        this.btnBurst.TabIndex = 4;
        this.btnBurst.Text = "BURST MODE";
        this.btnBurst.UseVisualStyleBackColor = false;
        this.btnBurst.Click += new System.EventHandler(this.btnBurst_Click);

        // btnExport
        this.btnExport.Font = new System.Drawing.Font("Segoe UI", 12F, System.Drawing.FontStyle.Bold);
        this.btnExport.Location = new System.Drawing.Point(312, 121);
        this.btnExport.Name = "btnExport";
        this.btnExport.Size = new System.Drawing.Size(160, 40);
        this.btnExport.TabIndex = 5;
        this.btnExport.Text = "EXPORT JAR";
        this.btnExport.UseVisualStyleBackColor = true;
        this.btnExport.Click += new System.EventHandler(this.btnExport_Click);

        // lblStatus
        this.lblStatus.AutoSize = true;
        this.lblStatus.Location = new System.Drawing.Point(12, 180);
        this.lblStatus.Name = "lblStatus";
        this.lblStatus.Size = new System.Drawing.Size(42, 15);
        this.lblStatus.TabIndex = 6;
        this.lblStatus.Text = "Ready.";

        // progressBar
        this.progressBar.Location = new System.Drawing.Point(12, 198);
        this.progressBar.Name = "progressBar";
        this.progressBar.Size = new System.Drawing.Size(460, 23);
        this.progressBar.TabIndex = 7;

        // Form1
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.ClientSize = new System.Drawing.Size(484, 233);
        this.Controls.Add(this.progressBar);
        this.Controls.Add(this.lblStatus);
        this.Controls.Add(this.btnExport);
        this.Controls.Add(this.btnBurst);
        this.Controls.Add(this.lblIntensity);
        this.Controls.Add(this.trackIntensity);
        this.Controls.Add(this.txtJarPath);
        this.Controls.Add(this.btnSelectJar);
        this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedSingle;
        this.MaximizeBox = false;
        this.Name = "Form1";
        this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
        this.Text = "Minecraft Corrupter";
        ((System.ComponentModel.ISupportInitialize)(this.trackIntensity)).EndInit();
        this.ResumeLayout(false);
        this.PerformLayout();
    }

    private System.Windows.Forms.Button btnSelectJar;
    private System.Windows.Forms.TextBox txtJarPath;
    private System.Windows.Forms.TrackBar trackIntensity;
    private System.Windows.Forms.Label lblIntensity;
    private System.Windows.Forms.Button btnBurst;
    private System.Windows.Forms.Button btnExport;
    private System.Windows.Forms.Label lblStatus;
    private System.Windows.Forms.ProgressBar progressBar;
}

using System;
using System.Windows.Forms;

namespace MinecraftCorrupter;

public partial class WarningForm : Form
{
    public WarningForm()
    {
        InitializeComponent();
    }

    private void btnAccept_Click(object sender, EventArgs e)
    {
        this.DialogResult = DialogResult.OK;
        this.Close();
    }
}

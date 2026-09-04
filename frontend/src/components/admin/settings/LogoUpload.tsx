import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import { Button, Image, message, Modal, Upload } from "antd";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { settingsApi } from "../../../api/settings";

interface LogoUploadProps {
  fileList: UploadFile[];
  uploading: boolean;
  onFileListChange: (files: UploadFile[]) => void;
  onUploadingChange: (loading: boolean) => void;
  onRemove: () => void;
  onSuccess: (url: string) => void;
}

export const LogoUpload = ({
  fileList,
  uploading,
  onFileListChange,
  onUploadingChange,
  onRemove,
  onSuccess,
}: LogoUploadProps) => {
  const uploadLogo = async (file: File): Promise<string> => {
    onUploadingChange(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await settingsApi.uploadLogo(formData);
      return response.url;
    } finally {
      onUploadingChange(false);
    }
  };

  const uploadProps: UploadProps = {
    listType: "picture-card",
    fileList,
    maxCount: 1,
    accept: "image/*",
    name: "file",
    action: "/api/settings/upload-logo",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("Можно загружать только изображения");
        return false;
      }
      const isLt5MB = file.size / 1024 / 1024 < 5;
      if (!isLt5MB) {
        message.error("Изображение должно быть меньше 5MB");
        return false;
      }
      onUploadingChange(true);
      return true;
    },
    onChange: ({ file, fileList: newFileList }) => {
      onFileListChange(newFileList);
      if (file.status === "done") {
        onUploadingChange(false);
        const url = file.response?.url;
        if (url) {
          onSuccess(url);
          message.success("Логотип загружен");
        }
      }
      if (file.status === "error") {
        onUploadingChange(false);
        message.error(file.response?.message || "Ошибка загрузки логотипа");
      }
    },
    onRemove: () => {
      onRemove();
      return true;
    },
    onPreview: (file) => {
      const url = file.url || file.thumbUrl;
      if (url) {
        Modal.info({
          title: "Просмотр логотипа",
          content: <Image src={url} alt="Logo" style={{ maxWidth: "100%" }} />,
          width: 600,
        });
      }
    },
    itemRender: (_, file) => {
      if (file.thumbUrl) {
        return (
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <img
              src={file.thumbUrl}
              alt={file.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                borderRadius: 8,
                padding: 4,
              }}
            />
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              style={{
                position: "absolute",
                top: 4,
                right: 4,
                background: "rgba(255,255,255,0.85)",
                borderRadius: "50%",
                width: 28,
                height: 28,
                padding: 0,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            />
          </div>
        );
      }
      return null;
    },
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        flexWrap: "wrap",
      }}
    >
      <Upload {...uploadProps}>
        {fileList.length === 0 && (
          <div style={{ padding: "16px 0", minWidth: 104 }}>
            <UploadOutlined style={{ fontSize: 24 }} />
            <div style={{ marginTop: 8 }}>Загрузить логотип</div>
          </div>
        )}
      </Upload>

      {fileList.length > 0 && (
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={onRemove}
          style={{ marginTop: 4 }}
        >
          Удалить логотип
        </Button>
      )}
    </div>
  );
};
